"use client";

import { create } from "zustand";
import { PaymentStatus, Transaction } from "@/types/payment";

interface PaymentStore {
  status: PaymentStatus;
  transactions: Transaction[];
  selectedTransactionId: string | null;
  currentTransactionId: string | null;
  attemptCount: number;
  userMessage: string;
  setStatus: (status: PaymentStatus) => void;
  setUserMessage: (message: string) => void;
  startTransaction: (transactionId: string) => void;
  setAttemptCount: (attempt: number) => void;
  upsertTransaction: (transaction: Transaction) => void;
  selectTransaction: (id: string) => void;
  loadPersistedTransactions: (transactions: Transaction[]) => void;
  resetFlow: () => void;
}

export const usePaymentStore = create<PaymentStore>((set) => ({
  status: "Idle",
  transactions: [],
  selectedTransactionId: null,
  currentTransactionId: null,
  attemptCount: 0,
  userMessage: "",
  setStatus: (status) => set({ status }),
  setUserMessage: (message) => set({ userMessage: message }),
  startTransaction: (transactionId) =>
    set({
      currentTransactionId: transactionId,
      attemptCount: 1,
      status: "Idle",
      userMessage: "",
    }),
  setAttemptCount: (attempt) => set({ attemptCount: attempt }),
  upsertTransaction: (transaction) =>
    set((state) => {
      const exists = state.transactions.some((item) => item.id === transaction.id);
      const transactions = exists
        ? state.transactions.map((item) =>
            item.id === transaction.id ? transaction : item,
          )
        : [transaction, ...state.transactions];

      return { transactions };
    }),
  selectTransaction: (id) => set({ selectedTransactionId: id }),
  loadPersistedTransactions: (transactions) => set({ transactions }),
  resetFlow: () =>
    set({
      status: "Idle",
      attemptCount: 0,
      currentTransactionId: null,
      userMessage: "",
    }),
}));
