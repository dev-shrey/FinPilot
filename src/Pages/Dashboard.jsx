
import { Link } from "react-router-dom";

// Sample financial data
const stats = [
  {
    title: "MONEY IN",
    amount: 50000,
    icon: "↙",
    color: "text-primary",
  },
  {
    title: "SPENT",
    amount: 26500,
    icon: "↗",
    color: "text-danger",
  },
  {
    title: "EMIS + INSURANCE",
    amount: 6300,
    icon: "▣",
    color: "text-text",
  },
  {
    title: "FREE MONEY",
    amount: 17200,
    icon: "▣",
    color: "text-primary",
  },
];

// Spending breakdown
const spending = [
  { name: "Home", amount: 15000, color: "bg-danger" },
  { name: "Food", amount: 6200, color: "bg-danger" },
  { name: "Travel", amount: 1800, color: "bg-danger" },
  { name: "Shopping", amount: 3500, color: "bg-danger" },
  { name: "EMI", amount: 4500, color: "bg-warning" },
  { name: "Insurance", amount: 1800, color: "bg-warning" },
];

// Recent transactions
const transactions = [
  {
    name: "Monthly Salary",
    date: "01 Dec, 2026",
    category: "Salary",
    type: "Income",
    amount: 50000,
  },
  {
    name: "Apartment Rent",
    date: "02 Dec, 2026",
    category: "Home",
    type: "Expense",
    amount: 15000,
  },
  {
    name: "FreshMart Groceries",
    date: "03 Dec, 2026",
    category: "Food",
    type: "Expense",
    amount: 3400,
  },
  {
    name: "Metro & Cab Pass",
    date: "04 Dec, 2026",
    category: "Travel",
    type: "Expense",
    amount: 1800,
  },
  {
    name: "Winter Jacket & Basics",
    date: "05 Dec, 2026",
    category: "Shopping",
    type: "Expense",
    amount: 3500,
  },
];

// Currency formatter
function inr(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-8 text-text max-md:p-4">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-muted">
          Here's your financial overview for this month.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="mb-6 grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">

        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-panel p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-muted">
                {item.title}
              </p>

              <span className={`text-xl ${item.color}`}>
                {item.icon}
              </span>
            </div>

            <h2 className={`mt-4 font-mono text-2xl font-bold ${item.color}`}>
              {inr(item.amount)}
            </h2>
          </div>
        ))}

      </div>

      {/* Spending Breakdown */}
      <section className="mb-6 rounded-2xl border border-border bg-panel p-6">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">
              Where is my money going?
            </h2>

            <p className="mt-1 text-xs text-muted">
              Monthly breakdown of ₹50,000 total income across categories and savings.
            </p>
          </div>

          <span className="font-mono text-xs text-muted">
            DEC 2026
          </span>
        </div>

        {/* Progress Bars */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 max-sm:grid-cols-1">

          {spending.map((item) => (
            <div key={item.name}>

              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium">{item.name}</span>

                <span className="font-mono font-semibold">
                  {inr(item.amount)}
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-[#263541]">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{
                    width: `${(item.amount / 50000) * 100}%`,
                  }}
                ></div>
              </div>

            </div>
          ))}

        </div>

        {/* Savings */}
        <div className="mt-6 border-t border-border pt-5">

          <div className="mb-2 flex justify-between text-sm">
            <span className="font-semibold text-primary">
              Savings (Remaining)
            </span>

            <span className="font-mono font-bold text-primary">
              ₹17,200
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-[#263541]">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: "34.4%" }}
            ></div>
          </div>

        </div>

      </section>

      {/* Recent Transactions */}
      <section className="rounded-2xl border border-border bg-panel p-5">

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            Recent Transactions
          </h2>

          <Link
            to="/transactions"
            className="text-xs font-semibold text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            <thead>
              <tr className="bg-[#263541] text-xs uppercase text-muted">
                <th className="rounded-l-lg p-4">Transaction</th>
                <th className="p-4">Category</th>
                <th className="p-4">Type</th>
                <th className="rounded-r-lg p-4 text-right">Amount</th>
              </tr>
            </thead>

            <tbody>

              {transactions.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-border last:border-0 hover:bg-background"
                >
                  <td className="p-4">
                    <p className="text-sm font-semibold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {item.date}
                    </p>
                  </td>

                  <td className="p-4 text-sm text-muted">
                    {item.category}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.type === "Income"
                          ? "bg-primary/15 text-primary"
                          : "bg-danger/15 text-danger"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>

                  <td
                    className={`p-4 text-right font-mono text-sm font-bold ${
                      item.type === "Income"
                        ? "text-primary"
                        : "text-danger"
                    }`}
                  >
                    {item.type === "Income" ? "+" : "-"}
                    {inr(item.amount)}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
