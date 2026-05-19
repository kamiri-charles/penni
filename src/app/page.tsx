"use client"

import { useState, useEffect } from "react";
import {  Dashboard } from "@/components/Dashboard"
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import { Plus } from "lucide-react";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [period, setPeriod] = useState<"week" | "month">("month");
  const [showAllTransactions, setShowAllTransactions] = useState(false);

  // Load transactions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance-transactions");
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load transactions:", e);
      }
    }
  }, []);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("finance-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions((prev) => [...prev, newTransaction]);
    setShowForm(false);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <h1 className="font-medium text-gray-100"><span className="text-blue-500 text-2xl">Penni </span>Finance Tracker</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4 pb-20 space-y-4">
        {/* Dashboard */}
        <Dashboard
          transactions={transactions}
          period={period}
          onPeriodChange={setPeriod}
        />

        {/* Transaction List */}
        <TransactionList
          transactions={transactions}
          onDelete={handleDeleteTransaction}
          limit={showAllTransactions ? undefined : 5}
          onViewMore={() => setShowAllTransactions(true)}
          showViewMore={!showAllTransactions}
        />

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-end md:items-center justify-center z-50 p-4">
            <div className="w-full max-w-md">
              <TransactionForm
                onAdd={handleAddTransaction}
                onClose={() => setShowForm(false)}
              />
            </div>
          </div>
        )}
      </main>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowForm(true)}
        className="fixed bottom-5 right-5 bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3.5 shadow-lg transition-colors"
        aria-label="Add transaction"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}
