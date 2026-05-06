import { NextRequest, NextResponse } from "next/server";
import { PaymentPayload } from "@/types/payment";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as PaymentPayload;

  if (!payload.transactionId || payload.amount <= 0) {
    return NextResponse.json({ message: "Invalid payment payload." }, { status: 400 });
  }

  const roll = Math.random();

  if (roll < 0.15) {
    await sleep(8000);
    return NextResponse.json({ outcome: "success", message: "Approved after delay." });
  }

  await sleep(2000);

  if (roll < 0.4) {
    const reasons = [
      "Insufficient funds",
      "Issuer declined transaction",
      "Card blocked for online payments",
    ];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    return NextResponse.json({ outcome: "failed", reason });
  }

  return NextResponse.json({ outcome: "success", message: "Payment approved." });
}
