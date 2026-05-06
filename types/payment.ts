export type PaymentStatus =
  | "Idle"
  | "Processing"
  | "Success"
  | "Failed"
  | "Timeout";

export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export type Currency = "INR" | "USD";

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: Currency;
  cardType: CardType;
  attempt: number;
}

export interface PaymentSuccessResponse {
  outcome: "success";
  message: string;
}

export interface PaymentFailureResponse {
  outcome: "failed";
  reason: string;
}

export type PaymentApiResponse = PaymentSuccessResponse | PaymentFailureResponse;

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  timestamp: string;
  attempts: number;
  lastError?: string;
}
