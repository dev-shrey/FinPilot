
import { useState } from "react";

const initialInvestments = [
  {
    id: 1,
    name: "Bank Fixed Deposit",
    cls: "Fixed Deposit",
    inv: 1500,
    cur: 1532,
  },
];

const allocation = [
  { name: "Fixed Deposit", percent: 40, risk: "Low", color: "#00e08a" },
  { name: "Index Mutual Fund", percent: 30, risk: "Medium", color: "#38bdf8" },
  { name: "Gold", percent: 15, risk: "Low", color: "#ffb84d" },
  { name: "Stocks", percent: 15, risk: "High", color: "#ff5d6c" },
];

function inr(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function Investments() {
  const [investments, setInvestments] = useState(initialInvestments);

  // Form states
  const [name, setName] = useState("");
  const [assetClass, setAssetClass] = useState("Fixed Deposit");
  const [invested, setInvested] = useState("");
  const [current, setCurrent] = useState("");

  // Portfolio calculations
  const totalInvested = investments.reduce(
    (total, item) => total + item.inv, 0
  );

  const currentValue = investments.reduce(
    (total, item) => total + item.cur, 0
  );

  const gain = currentValue - totalInvested;

  const returnPercent = totalInvested > 0
    ? (gain / totalInvested) * 100
    : 0;

  // Sample financial calculations
  const income = 50000;
  const spent = 26500;
  const bills = 6300;

  const freeMoney = income - spent - bills;
  const safeToInvest = Math.max(0, freeMoney * 0.6);

  // Add investment
  const addInvestment = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !invested ||
      !current ||
      Number(invested) <= 0 ||
      Number(current) < 0
    ) {
      alert("Please enter valid investment details.");
      return;
    }

    const newInvestment = {
      id: Date.now(),
      name: name.trim(),
      cls: assetClass,
      inv: Number(invested),
      cur: Number(current),
    };

    setInvestments([...investments, newInvestment]);

    // Reset form
    setName("");
    setAssetClass("Fixed Deposit");
    setInvested("");
    setCurrent("");
  };

  // Delete investment
  const deleteInvestment = (id) => {
    setInvestments(
      investments.filter((item) => item.id !== id)
    );
  };

  // Donut chart
  const donutStyle = {
    background: `conic-gradient(
      ${allocation[0].color} 0% 40%,
      ${allocation[1].color} 40% 70%,
      ${allocation[2].color} 70% 85%,
      ${allocation[3].color} 85% 100%
    )`,
  };

  return (
    <div className="min-h-screen bg-background p-8 text-text max-md:p-4">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Investments
        </h1>

        <p className="mt-2 text-sm text-muted">
          Monitor your portfolio and understand your growth.
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="mb-5 grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">

        {[
          {
            title: "TOTAL INVESTED",
            value: inr(totalInvested),
            color: "text-text",
            icon: "▣",
          },
          {
            title: "CURRENT VALUE",
            value: inr(currentValue),
            color: "text-text",
            icon: "▴",
          },
          {
            title: "TOTAL GAIN/LOSS",
            value: `${gain >= 0 ? "+" : "-"}${inr(Math.abs(gain))}`,
            color: gain >= 0 ? "text-primary" : "text-danger",
            icon: "↗",
          },
          {
            title: "RETURN PERCENTAGE",
            value: `${returnPercent >= 0 ? "+" : ""}${returnPercent.toFixed(2)}%`,
            color: returnPercent >= 0 ? "text-primary" : "text-danger",
            icon: "%",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-panel p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-muted">
                {item.title}
              </p>

              <span className={item.color}>
                {item.icon}
              </span>
            </div>

            <h2 className={`mt-4 font-mono text-2xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}

      </div>

      {/* Investment Warning */}
      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4">

        <span className="text-xl text-warning">⚠</span>

        <p className="text-xs leading-6 text-warning">
          Learning tool only, not financial advice. Prices are manually
          entered, not live. Never invest money needed for rent,
          EMIs or emergencies.
        </p>

      </div>

      {/* Safe Investment Suggestion */}
      <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-primary/40 bg-primary/10 p-5 max-sm:flex-col max-sm:items-start">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-xl text-primary">
            ◉
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Safe Investment Headroom
            </p>

            <h2 className="mt-1 text-lg font-bold text-text">
              You can safely invest about {inr(safeToInvest)} this month.
            </h2>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-primary/15 px-4 py-2 font-mono text-xs font-bold text-primary">
          60% of free cash
        </span>

      </div>

      {/* Allocation and Donut Chart */}
      <div className="mb-6 grid grid-cols-5 gap-5 max-lg:grid-cols-1">

        {/* Suggested Allocation Table */}
        <section className="col-span-3 rounded-2xl border border-border bg-panel p-5">

          <h2 className="text-lg font-bold">
            Suggested Allocation
          </h2>

          <p className="mb-5 mt-1 text-xs text-muted">
            Balanced asset mix across safety and long-term growth.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] text-left">

              <thead>
                <tr className="bg-[#263541] text-xs uppercase text-muted">
                  <th className="rounded-l-lg p-3">Asset</th>
                  <th className="p-3 text-center">Allocation</th>
                  <th className="rounded-r-lg p-3 text-center">Risk</th>
                </tr>
              </thead>

              <tbody>
                {allocation.map((item) => (
                  <tr
                    key={item.name}
                    className="border-b border-border last:border-0"
                  >
                    <td className="p-4 text-sm font-medium">
                      {item.name}
                    </td>

                    <td className="p-4 text-center font-mono text-sm font-bold">
                      {item.percent}%
                    </td>

                    <td className="p-4 text-center">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.risk === "Low"
                            ? "bg-primary/15 text-primary"
                            : item.risk === "Medium"
                            ? "bg-warning/15 text-warning"
                            : "bg-danger/15 text-danger"
                        }`}
                      >
                        {item.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </section>

        {/* Allocation Donut */}
        <section className="col-span-2 rounded-2xl border border-border bg-panel p-5">

          <h2 className="text-lg font-bold">
            Allocation Breakdown
          </h2>

          <p className="mt-1 text-xs text-muted">
            Target portfolio split
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">

            {/* CSS Donut Chart */}
            <div
              className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
              style={donutStyle}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-panel">
                <p className="font-mono text-lg font-bold">
                  100%
                </p>

                <p className="text-xs text-muted">
                  Target
                </p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-4">
              {allocation.map((item) => (
                <div key={item.name} className="flex items-center gap-2">

                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></span>

                  <div>
                    <p className="text-xs font-medium">
                      {item.name}
                    </p>

                    <p className="font-mono text-xs text-muted">
                      {item.percent}%
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </section>

      </div>

      {/* Add Investment Form */}
      <section className="mb-6 rounded-2xl border border-border bg-panel p-5">

        <h2 className="mb-5 text-lg font-bold">
          Add Investment
        </h2>

        <form
          onSubmit={addInvestment}
          className="grid grid-cols-5 items-end gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1"
        >

          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Investment Name
            </label>

            <input
              type="text"
              placeholder="e.g. Nifty 50 Index"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Asset Class
            </label>

            <select
              value={assetClass}
              onChange={(e) => setAssetClass(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
            >
              <option>Fixed Deposit</option>
              <option>Mutual Fund</option>
              <option>Stocks & ETFs</option>
              <option>Gold</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Invested Amount (₹)
            </label>

            <input
              type="number"
              min="1"
              placeholder="e.g. 3000"
              value={invested}
              onChange={(e) => setInvested(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 font-mono text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Current Value (₹)
            </label>

            <input
              type="number"
              min="0"
              placeholder="e.g. 3180"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 font-mono text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-3 text-sm font-bold text-background hover:brightness-90"
          >
            + Add Investment
          </button>

        </form>

      </section>

      {/* Holdings Table */}
      <section className="rounded-2xl border border-border bg-panel p-5">

        <h2 className="mb-5 text-lg font-bold">
          Your Holdings
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead>
              <tr className="bg-[#263541] text-xs uppercase text-muted">
                <th className="rounded-l-lg p-4">Investment Name</th>
                <th className="p-4">Asset Class</th>
                <th className="p-4 text-right">Invested Amount</th>
                <th className="p-4 text-right">Current Value</th>
                <th className="p-4 text-right">Gain/Loss</th>
                <th className="rounded-r-lg p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>

              {investments.map((item) => {
                const itemGain = item.cur - item.inv;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-border last:border-0 hover:bg-background"
                  >
                    <td className="p-4 text-sm font-semibold">
                      {item.name}
                    </td>

                    <td className="p-4 text-sm text-muted">
                      {item.cls}
                    </td>

                    <td className="p-4 text-right font-mono text-sm">
                      {inr(item.inv)}
                    </td>

                    <td className="p-4 text-right font-mono text-sm">
                      {inr(item.cur)}
                    </td>

                    <td className={`p-4 text-right font-mono text-sm font-bold ${
                      itemGain >= 0 ? "text-primary" : "text-danger"
                    }`}>
                      {itemGain >= 0 ? "+" : "-"}
                      {inr(Math.abs(itemGain))}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => deleteInvestment(item.id)}
                        className="rounded-lg border border-border px-3 py-2 text-sm text-muted hover:border-danger hover:bg-danger/10 hover:text-danger"
                        title="Delete investment"
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                );
              })}

              {investments.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-sm text-muted">
                    No investments added yet.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Investments;
