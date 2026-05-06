"use client";

import { PaymentStatus } from "@/types/payment";

interface StatusScreenProps {
  status: PaymentStatus;
  message: string;
  attempts: number;
  maxAttempts: number;
  onRetry: () => void;
  canRetry: boolean;
}

export const StatusScreen = ({
  status,
  message,
  attempts,
  maxAttempts,
  onRetry,
  canRetry,
}: StatusScreenProps) => {
  if (status === "Idle") {
    return null;
  }

  return (
    <section className="panel status-panel" aria-live="polite">
      <h2 tabIndex={-1} id="result-heading">
        {status === "Processing" && "Processing Payment"}
        {status === "Success" && "Payment Successful"}
        {status === "Failed" && "Payment Failed"}
        {status === "Timeout" && "Payment Timed Out"}
      </h2>
      <p>{message}</p>
      {(status === "Failed" || status === "Timeout") && (
        <>
          <p>
            Attempt {attempts} of {maxAttempts}
          </p>
          <button onClick={onRetry} disabled={!canRetry}>
            Retry Payment
          </button>
          {!canRetry && (
            <p className="error">Maximum retry attempts reached for this transaction.</p>
          )}
        </>
      )}
    </section>
  );
};
