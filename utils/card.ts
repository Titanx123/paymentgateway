import { CardType } from "@/types/payment";

export const detectCardType = (value: string): CardType => {
  const digits = value.replace(/\D/g, "");

  if (digits.startsWith("4")) {
    return "visa";
  }

  if (/^5[1-5]/.test(digits) || /^2(2[2-9]|[3-6]|7[01]|720)/.test(digits)) {
    return "mastercard";
  }

  if (/^3[47]/.test(digits)) {
    return "amex";
  }

  return "unknown";
};

export const formatCardNumber = (value: string, cardType: CardType): string => {
  const digits = value.replace(/\D/g, "");
  const maxLength = cardType === "amex" ? 15 : 16;
  const trimmed = digits.slice(0, maxLength);

  if (cardType === "amex") {
    const part1 = trimmed.slice(0, 4);
    const part2 = trimmed.slice(4, 10);
    const part3 = trimmed.slice(10, 15);
    return [part1, part2, part3].filter(Boolean).join(" ");
  }

  return trimmed.replace(/(\d{4})(?=\d)/g, "$1 ");
};

export const formatExpiry = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

export const maskCardNumber = (value: string): string => {
  const digits = value.replace(/\s/g, "");
  if (!digits) {
    return "•••• •••• •••• ••••";
  }

  const visible = digits.slice(-4);
  const hiddenLength = Math.max(0, digits.length - 4);
  const masked = `${"•".repeat(hiddenLength)}${visible}`;

  if (digits.length === 15) {
    return masked.replace(/(\d|•{4})(?=.)/g, "$1 ").trim();
  }

  return masked.replace(/(.{4})/g, "$1 ").trim();
};
