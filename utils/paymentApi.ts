import { PaymentApiResponse, PaymentPayload } from "@/types/payment";

export class PaymentTimeoutError extends Error {
  constructor() {
    super("The payment request timed out. Please try again.");
    this.name = "PaymentTimeoutError";
  }
}

export class PaymentNetworkError extends Error {
  constructor() {
    super("Network issue while processing payment. Check your connection and retry.");
    this.name = "PaymentNetworkError";
  }
}

export const pay = async (
  payload: PaymentPayload,
  timeoutMs = 6000,
): Promise<PaymentApiResponse> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch("/api/pay", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new PaymentNetworkError();
    }

    return (await response.json()) as PaymentApiResponse;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new PaymentTimeoutError();
    }
    throw new PaymentNetworkError();
  } finally {
    clearTimeout(timeoutId);
  }
};
