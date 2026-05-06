import { CardType } from "@/types/payment";

const currentMonthBoundary = (): { month: number; year: number } => {
  const now = new Date();
  return { month: now.getMonth() + 1, year: now.getFullYear() % 100 };
};

export const validateCardholderName = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Cardholder name is required.";
  }
  if (trimmed.length < 2) {
    return "Cardholder name must be at least 2 characters.";
  }
  return "";
};

export const validateCardNumber = (value: string, cardType: CardType): string => {
  const digits = value.replace(/\D/g, "");
  if (!digits) {
    return "Card number is required.";
  }
  const expectedLength = cardType === "amex" ? 15 : 16;
  if (digits.length !== expectedLength) {
    return `Card number must be ${expectedLength} digits.`;
  }
  if (cardType === "unknown") {
    return "Only Visa, Mastercard, and Amex are accepted.";
  }
  return "";
};

export const validateExpiry = (value: string): string => {
  if (!value) {
    return "Expiry date is required.";
  }

  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) {
    return "Use MM/YY format.";
  }

  const month = Number(match[1]);
  const year = Number(match[2]);
  if (month < 1 || month > 12) {
    return "Month must be between 01 and 12.";
  }

  const current = currentMonthBoundary();
  if (year < current.year || (year === current.year && month < current.month)) {
    return "Card expiry cannot be in the past.";
  }

  return "";
};

export const validateCvv = (value: string, cardType: CardType): string => {
  if (!value) {
    return "CVV is required.";
  }

  const digits = value.replace(/\D/g, "");
  const expectedLength = cardType === "amex" ? 4 : 3;
  if (digits.length !== expectedLength) {
    return `CVV must be ${expectedLength} digits.`;
  }

  return "";
};

export const validateAmount = (value: string): string => {
  if (!value) {
    return "Amount is required.";
  }
  const numeric = Number(value);
  if (Number.isNaN(numeric) || numeric <= 0) {
    return "Amount must be greater than 0.";
  }
  return "";
};
