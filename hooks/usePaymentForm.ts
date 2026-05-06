"use client";

import { useMemo, useState } from "react";
import { CardType, Currency } from "@/types/payment";
import { detectCardType, formatCardNumber, formatExpiry } from "@/utils/card";
import {
  validateAmount,
  validateCardNumber,
  validateCardholderName,
  validateCvv,
  validateExpiry,
} from "@/utils/validation";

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

const initialValues: PaymentFormValues = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

const initialTouched: PaymentFormTouched = {
  cardholderName: false,
  cardNumber: false,
  expiry: false,
  cvv: false,
  amount: false,
  currency: false,
};

export const usePaymentForm = () => {
  const [values, setValues] = useState<PaymentFormValues>(initialValues);
  const [touched, setTouched] = useState<PaymentFormTouched>(initialTouched);

  const cardType = useMemo<CardType>(
    () => detectCardType(values.cardNumber),
    [values.cardNumber],
  );

  const errors = useMemo<PaymentFormErrors>(() => {
    return {
      cardholderName: validateCardholderName(values.cardholderName),
      cardNumber: validateCardNumber(values.cardNumber, cardType),
      expiry: validateExpiry(values.expiry),
      cvv: validateCvv(values.cvv, cardType),
      amount: validateAmount(values.amount),
      currency: "",
    };
  }, [cardType, values]);

  const isValid = useMemo(
    () => Object.values(errors).every((error) => error.length === 0),
    [errors],
  );

  const setField = <K extends keyof PaymentFormValues>(
    field: K,
    value: PaymentFormValues[K],
  ) => {
    setValues((current) => {
      if (field === "cardNumber") {
        const type = detectCardType(String(value));
        return { ...current, [field]: formatCardNumber(String(value), type) };
      }
      if (field === "expiry") {
        return { ...current, [field]: formatExpiry(String(value)) };
      }
      if (field === "cvv") {
        return { ...current, [field]: String(value).replace(/\D/g, "").slice(0, 4) };
      }
      if (field === "amount") {
        return {
          ...current,
          [field]: String(value).replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1"),
        };
      }
      return { ...current, [field]: value };
    });
  };

  const touchField = (field: keyof PaymentFormValues) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const touchAll = () => {
    setTouched({
      cardholderName: true,
      cardNumber: true,
      expiry: true,
      cvv: true,
      amount: true,
      currency: true,
    });
  };

  const resetForm = () => {
    setValues(initialValues);
    setTouched(initialTouched);
  };

  return {
    values,
    touched,
    errors,
    cardType,
    isValid,
    setField,
    touchField,
    touchAll,
    resetForm,
  };
};
