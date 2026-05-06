"use client";

import { CardType } from "@/types/payment";

interface CardPreviewProps {
  cardNumber: string;
  cardholderName: string;
  expiry: string;
  cardType: CardType;
}

const cardTypeLabel: Record<CardType, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "Amex",
  unknown: "Card",
};

export const CardPreview = ({
  cardNumber,
  cardholderName,
  expiry,
  cardType,
}: CardPreviewProps) => {
  return (
    <section className="card-preview" aria-label="Card preview">
      <div className="card-preview__type">{cardTypeLabel[cardType]}</div>
      <div className="card-preview__number">{cardNumber || "•••• •••• •••• ••••"}</div>
      <div className="card-preview__footer">
        <div>
          <p className="card-preview__label">Cardholder</p>
          <p>{cardholderName || "YOUR NAME"}</p>
        </div>
        <div>
          <p className="card-preview__label">Expires</p>
          <p>{expiry || "MM/YY"}</p>
        </div>
      </div>
    </section>
  );
};
