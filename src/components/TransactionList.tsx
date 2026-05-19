import { Trash2, Edit } from "lucide-react";
import { format } from "date-fns";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  limit?: number;
  onViewMore?: () => void;
  showViewMore?: boolean;
}

export function TransactionList({
  transactions,
  onDelete,
  limit,
  onViewMore,
  showViewMore = false,
}: TransactionListProps) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const displayedTransactions = limit
    ? sortedTransactions.slice(0, limit)
    : sortedTransactions;
  const hasMore = limit && sortedTransactions.length > limit;

  if (transactions.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-center">
        <p className="text-sm text-gray-400">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden">
      <div className="p-3 border-b border-gray-700">
        <h3 className="text-sm font-medium text-gray-200">
          Recent Transactions
        </h3>
      </div>
      <div className="divide-y divide-gray-700">
        {displayedTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="p-3 hover:bg-gray-700/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      transaction.type === "income"
                        ? "bg-green-900/30 text-green-400"
                        : "bg-red-900/30 text-red-400"
                    }`}
                  >
                    {transaction.type}
                  </span>
                  <span className="text-xs text-gray-400">
                    {transaction.category}
                  </span>
                </div>
                {transaction.description && (
                  <p className="text-sm text-gray-300 truncate">
                    {transaction.description}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {format(new Date(transaction.date), "MMM dd, yyyy")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-semibold ${
                    transaction.type === "income"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}$
                  {transaction.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => onDelete(transaction.id)}
                  className="p-1 hover:bg-red-900/30 rounded text-red-400 transition-colors"
                  aria-label="Delete transaction"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && showViewMore && onViewMore && (
        <button
          onClick={onViewMore}
          className="w-full p-3 text-sm text-blue-400 hover:bg-gray-700/50 transition-colors"
        >
          View More ({sortedTransactions.length - limit} more)
        </button>
      )}
    </div>
  );
}
