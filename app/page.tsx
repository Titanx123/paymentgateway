"use client";

import { useEffect, useRef } from "react";
import { CardPreview } from "@/components/CardPreview";
import { PaymentForm } from "@/components/PaymentForm";
import { StatusScreen } from "@/components/StatusScreen";
import { TransactionHistory } from "@/components/TransactionHistory";
import { usePaymentForm } from "@/hooks/usePaymentForm";
import { usePaymentStore } from "@/store/paymentStore";
import { PaymentPayload, Transaction } from "@/types/payment";
import { pay, PaymentNetworkError, PaymentTimeoutError } from "@/utils/paymentApi";
import { loadTransactions, saveTransactions } from "@/utils/storage";

const MAX_ATTEMPTS = 3;

export default function Home() {
  const resultRef = useRef<HTMLElement | null>(null);
  const {
    status,
    userMessage,
    attemptCount,
    currentTransactionId,
    transactions,
    selectedTransactionId,
    setStatus,
    setUserMessage,
    setAttemptCount,
    startTransaction,
    upsertTransaction,
    selectTransaction,
    loadPersistedTransactions,
  } = usePaymentStore();

  const { values, touched, errors, cardType, isValid, setField, touchField, resetForm } =
    usePaymentForm();

  useEffect(() => {
    loadPersistedTransactions(loadTransactions());
  }, [loadPersistedTransactions]);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    if (status === "Success" || status === "Failed" || status === "Timeout") {
      resultRef.current?.focus();
    }
  }, [status]);

  const executePayment = async (transactionId: string, attempt: number) => {
    setAttemptCount(attempt);

    const payload: PaymentPayload = {
      transactionId,
      cardholderName: values.cardholderName.trim(),
      cardNumber: values.cardNumber.replace(/\s/g, ""),
      expiry: values.expiry,
      cvv: values.cvv,
      amount: Number(values.amount),
      currency: values.currency,
      cardType,
      attempt,
    };

    const baseTransaction: Transaction = {
      id: transactionId,
      amount: payload.amount,
      currency: payload.currency,
      status: "Processing",
      timestamp: new Date().toISOString(),
      attempts: attempt,
    };

    setStatus("Processing");
    setUserMessage("We are securely processing your payment.");
    upsertTransaction(baseTransaction);

    try {
      const response = await pay(payload, 6000);

      if (response.outcome === "success") {
        setStatus("Success");
        setUserMessage("Your payment was completed successfully.");
        upsertTransaction({
          ...baseTransaction,
          status: "Success",
          timestamp: new Date().toISOString(),
        });
        // Clear sensitive form data after a successful payment.
        resetForm();
      } else {
        setStatus("Failed");
        setUserMessage(`Payment failed: ${response.reason}`);
        upsertTransaction({
          ...baseTransaction,
          status: "Failed",
          timestamp: new Date().toISOString(),
          lastError: response.reason,
        });
      }
    } catch (error) {
      if (error instanceof PaymentTimeoutError) {
        setStatus("Timeout");
        setUserMessage("This payment is taking too long and has timed out.");
        upsertTransaction({
          ...baseTransaction,
          status: "Timeout",
          timestamp: new Date().toISOString(),
          lastError: "Request timed out after 6 seconds.",
        });
        return;
      }

      if (error instanceof PaymentNetworkError) {
        setStatus("Failed");
        setUserMessage(error.message);
        upsertTransaction({
          ...baseTransaction,
          status: "Failed",
          timestamp: new Date().toISOString(),
          lastError: "Network error while contacting payment gateway.",
        });
      }
    }
  };

  const handleSubmit = async () => {
    if (!isValid || status === "Processing") {
      return;
    }

    const transactionId = crypto.randomUUID();
    startTransaction(transactionId);
    await executePayment(transactionId, 1);
  };

  const handleRetry = async () => {
    if (!currentTransactionId || status === "Processing") {
      return;
    }

    if (attemptCount >= MAX_ATTEMPTS) {
      setUserMessage("Final failure: retry limit reached for this transaction.");
      return;
    }

    const nextAttempt = attemptCount + 1;
    await executePayment(currentTransactionId, nextAttempt);
  };

  const canRetry =
    (status === "Failed" || status === "Timeout") && attemptCount > 0 && attemptCount < MAX_ATTEMPTS;

  return (
    <main className="page">
      <header>
        <h1>Payment Gateway UI</h1>
        <p>Simulated gateway with idempotent retries and transaction tracking.</p>
      </header>

      <div className="layout">
        <div className="left-column">
          <PaymentForm
            values={values}
            errors={errors}
            touched={touched}
            cardType={cardType}
            submitting={status === "Processing"}
            isValid={isValid}
            onFieldChange={setField}
            onBlur={touchField}
            onSubmit={handleSubmit}
          />
          <CardPreview
            cardNumber={values.cardNumber}
            cardholderName={values.cardholderName}
            expiry={values.expiry}
            cardType={cardType}
          />
          <section
            ref={resultRef}
            className="result-anchor"
            tabIndex={-1}
            aria-label="Payment result section"
          >
            <StatusScreen
              status={status}
              message={userMessage}
              attempts={attemptCount}
              maxAttempts={MAX_ATTEMPTS}
              onRetry={handleRetry}
              canRetry={canRetry}
            />
          </section>
        </div>
        <TransactionHistory
          transactions={transactions}
          selectedTransactionId={selectedTransactionId}
          onSelect={selectTransaction}
        />
      </div>
    </main>
  );
}
