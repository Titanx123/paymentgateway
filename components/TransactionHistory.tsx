"use client";

import { Transaction } from "@/types/payment";

interface TransactionHistoryProps {
  transactions: Transaction[];
  selectedTransactionId: string | null;
  onSelect: (id: string) => void;
}

const formatAmount = (amount: number, currency: string): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);

export const TransactionHistory = ({
  transactions,
  selectedTransactionId,
  onSelect,
}: TransactionHistoryProps) => {
  const selected = transactions.find((item) => item.id === selectedTransactionId) ?? null;

  return (
    <section className="panel">
      <h2>Transaction History</h2>
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <ul className="history-list">
          {transactions.map((transaction) => (
            <li key={transaction.id}>
              <button
                className={`history-item ${
                  transaction.id === selectedTransactionId ? "history-item--active" : ""
                }`}
                onClick={() => onSelect(transaction.id)}
              >
                <span>{transaction.id.slice(0, 8)}</span>
                <span>{formatAmount(transaction.amount, transaction.currency)}</span>
                <span>{transaction.status}</span>
                <span>{new Date(transaction.timestamp).toLocaleString()}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <article className="details">
          <h3>Transaction Details</h3>
          <p>ID: {selected.id}</p>
          <p>Amount: {formatAmount(selected.amount, selected.currency)}</p>
          <p>Status: {selected.status}</p>
          <p>Attempts: {selected.attempts}</p>
          <p>Updated: {new Date(selected.timestamp).toLocaleString()}</p>
          {selected.lastError && <p>Reason: {selected.lastError}</p>}
        </article>
      )}
    </section>
  );
};
