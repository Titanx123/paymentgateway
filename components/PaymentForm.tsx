"use client";

import { CardType, Currency } from "@/types/payment";

interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
}

type PaymentFormErrors = Record<keyof PaymentFormValues, string>;
type PaymentFormTouched = Record<keyof PaymentFormValues, boolean>;

interface PaymentFormProps {
  values: PaymentFormValues;
  errors: PaymentFormErrors;
  touched: PaymentFormTouched;
  cardType: CardType;
  submitting: boolean;
  isValid: boolean;
  onFieldChange: <K extends keyof PaymentFormValues>(
    field: K,
    value: PaymentFormValues[K],
  ) => void;
  onBlur: (field: keyof PaymentFormValues) => void;
  onSubmit: () => void;
}

const cardBadge: Record<CardType, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "Amex",
  unknown: "Unknown",
};

export const PaymentForm = ({
  values,
  errors,
  touched,
  cardType,
  submitting,
  isValid,
  onFieldChange,
  onBlur,
  onSubmit,
}: PaymentFormProps) => {
  const showError = (field: keyof PaymentFormValues) => touched[field] && errors[field];

  return (
    <section className="panel">
      <h2>Payment Form</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        noValidate
      >
        <div className="field">
          <label htmlFor="cardholderName">Cardholder Name</label>
          <input
            id="cardholderName"
            value={values.cardholderName}
            onChange={(event) => onFieldChange("cardholderName", event.target.value)}
            onBlur={() => onBlur("cardholderName")}
            aria-describedby="cardholderName-error"
          />
          <p id="cardholderName-error" className="error">
            {showError("cardholderName")}
          </p>
        </div>

        <div className="field">
          <label htmlFor="cardNumber">Card Number</label>
          <div className="input-with-badge">
            <input
              id="cardNumber"
              inputMode="numeric"
              value={values.cardNumber}
              onChange={(event) => onFieldChange("cardNumber", event.target.value)}
              onBlur={() => onBlur("cardNumber")}
              aria-describedby="cardNumber-error"
              placeholder="4242 4242 4242 4242"
            />
            <span className="badge">{cardBadge[cardType]}</span>
          </div>
          <p id="cardNumber-error" className="error">
            {showError("cardNumber")}
          </p>
        </div>

        <div className="row">
          <div className="field">
            <label htmlFor="expiry">Expiry (MM/YY)</label>
            <input
              id="expiry"
              inputMode="numeric"
              value={values.expiry}
              onChange={(event) => onFieldChange("expiry", event.target.value)}
              onBlur={() => onBlur("expiry")}
              aria-describedby="expiry-error"
              placeholder="MM/YY"
            />
            <p id="expiry-error" className="error">
              {showError("expiry")}
            </p>
          </div>

          <div className="field">
            <label htmlFor="cvv">CVV</label>
            <input
              id="cvv"
              inputMode="numeric"
              value={values.cvv}
              onChange={(event) => onFieldChange("cvv", event.target.value)}
              onBlur={() => onBlur("cvv")}
              aria-describedby="cvv-error"
              placeholder={cardType === "amex" ? "4 digits" : "3 digits"}
            />
            <p id="cvv-error" className="error">
              {showError("cvv")}
            </p>
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              value={values.currency}
              onChange={(event) =>
                onFieldChange("currency", event.target.value as PaymentFormValues["currency"])
              }
              onBlur={() => onBlur("currency")}
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              inputMode="decimal"
              value={values.amount}
              onChange={(event) => onFieldChange("amount", event.target.value)}
              onBlur={() => onBlur("amount")}
              aria-describedby="amount-error"
              placeholder="100.00"
            />
            <p id="amount-error" className="error">
              {showError("amount")}
            </p>
          </div>
        </div>

        <button type="submit" disabled={!isValid || submitting}>
          {submitting ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </section>
  );
};
