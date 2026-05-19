import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
} from "date-fns";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface DashboardProps {
  transactions: Transaction[];
  period: "week" | "month";
  onPeriodChange: (period: "week" | "month") => void;
}

const COLORS = [
  "#3b82f6", // blue
  "#ef4444", // red
  "#10b981", // green
  "#f59e0b", // amber
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#14b8a6", // teal
];

export function Dashboard({
  transactions,
  period,
  onPeriodChange,
}: DashboardProps) {
  const now = new Date();
  const periodStart = period === "week" ? startOfWeek(now) : startOfMonth(now);
  const periodEnd = period === "week" ? endOfWeek(now) : endOfMonth(now);

  // Filter transactions for current period
  const filteredTransactions = transactions.filter((t) =>
    isWithinInterval(new Date(t.date), { start: periodStart, end: periodEnd }),
  );

  const totalIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  // Group expenses by category for pie chart
  const expensesByCategory = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      },
      {} as Record<string, number>,
    );

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-4">
      {/* Period Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => onPeriodChange("week")}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            period === "week"
              ? "bg-blue-500 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
        >
          This Week
        </button>
        <button
          onClick={() => onPeriodChange("month")}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            period === "month"
              ? "bg-blue-500 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
        >
          This Month
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">Income</p>
              <p className="text-xl font-bold text-green-400">
                ${totalIncome.toFixed(2)}
              </p>
            </div>
            <div className="p-2 rounded-full bg-green-900/30">
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">Expenses</p>
              <p className="text-xl font-bold text-red-400">
                ${totalExpenses.toFixed(2)}
              </p>
            </div>
            <div className="p-2 rounded-full bg-red-900/30">
              <TrendingDown className="w-4 h-4 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Expense Breakdown Chart */}
      {pieData.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-sm font-medium mb-3 text-gray-200">
            Expense Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
                }
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`$${Number(value).toFixed(2)}`, "Value"]}
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e5e7eb" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {filteredTransactions.length === 0 && (
        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <p className="text-sm text-gray-400">
            No transactions for this {period}.
          </p>
        </div>
      )}
    </div>
  );
}
