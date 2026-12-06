
import { Link } from "react-router-dom";

// Budget category data
const budgets = [
  {
    name: "Home",
    icon: "⌂",
    spent: 15000,
    limit: 15000,
  },
  {
    name: "Food",
    icon: "♨",
    spent: 6200,
    limit: 8000,
  },
  {
    name: "Travel",
    icon: "✈",
    spent: 1800,
    limit: 3000,
  },
  {
    name: "Shopping",
    icon: "▣",
    spent: 3500,
    limit: 4000,
  },
];

// Currency formatter
function inr(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function Budget() {
  const totalBudget = budgets.reduce(
    (total, item) => total + item.limit,
    0
  );

  const totalSpent = budgets.reduce(
    (total, item) => total + item.spent,
    0
  );

  const remaining = totalBudget - totalSpent;

  const usage = (totalSpent / totalBudget) * 100;

  // Summary cards
  const stats = [
    {
      title: "TOTAL BUDGET",
      amount: inr(totalBudget),
      icon: "♜",
      color: "text-text",
    },
    {
      title: "TOTAL SPENT",
      amount: inr(totalSpent),
      icon: "↗",
      color: "text-danger",
    },
    {
      title: "REMAINING BUDGET",
      amount: inr(remaining),
      icon: "✓",
      color: "text-primary",
    },
    {
      title: "BUDGET USAGE %",
      amount: usage.toFixed(1) + "%",
      icon: "◉",
      color: "text-warning",
    },
  ];

  return (
    <div className="min-h-screen bg-background p-8 text-text max-md:p-4">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Budget & Spending
        </h1>

        <p className="mt-2 text-sm text-muted">
          Stay within your monthly spending limits.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">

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
              {item.amount}
            </h2>
          </div>
        ))}

      </div>

      {/* Category Budgets */}
      <section>

        <h2 className="mb-5 text-lg font-bold">
          Category Budgets
        </h2>

        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">

          {budgets.map((item) => {

            const percentage = (item.spent / item.limit) * 100;

            const left = item.limit - item.spent;

            // Change color according to budget usage
            const barColor =
              percentage >= 100
                ? "bg-danger"
                : percentage >= 85
                ? "bg-warning"
                : "bg-primary";

            const textColor =
              percentage >= 100
                ? "text-danger"
                : percentage >= 85
                ? "text-warning"
                : "text-primary";

            return (
              <div
                key={item.name}
                className="rounded-2xl border border-border bg-panel p-6"
              >

                {/* Category Header */}
                <div className="mb-5 flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <span className="text-lg text-muted">
                      {item.icon}
                    </span>

                    <h3 className="font-semibold">
                      {item.name}
                    </h3>
                  </div>

                  <span className={`font-mono text-xs font-bold ${textColor}`}>
                    {percentage.toFixed(1)}% USED
                  </span>

                </div>

                {/* Progress Bar */}
                <div className="mb-5 h-3 overflow-hidden rounded-full bg-[#263541]">

                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                    }}
                  ></div>

                </div>

                {/* Budget Details */}
                <div className="grid grid-cols-3 gap-2">

                  <div>
                    <p className="mb-1 text-xs text-muted">
                      Spent
                    </p>

                    <p className="font-mono text-sm font-bold">
                      {inr(item.spent)}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-muted">
                      Limit
                    </p>

                    <p className="font-mono text-sm font-bold">
                      {inr(item.limit)}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="mb-1 text-xs text-muted">
                      Remaining
                    </p>

                    <p className={`font-mono text-sm font-bold ${
                      left < 0 ? "text-danger" : "text-primary"
                    }`}>
                      {inr(Math.abs(left))}
                    </p>
                  </div>

                </div>

                {left < 0 && (
                  <p className="mt-4 text-xs font-semibold text-danger">
                    Budget exceeded by {inr(Math.abs(left))}
                  </p>
                )}

              </div>
            );
          })}

        </div>

      </section>

    </div>
  );
}

export default Budget;
