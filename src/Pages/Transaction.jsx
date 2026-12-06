
import { useState } from "react";

function Transactions() {
  // Initial transaction data
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Monthly Salary", cat: "Salary", type: "Income", amt: 50000 },
    { id: 2, name: "Apartment Rent", cat: "Home", type: "Expense", amt: 15000 },
    { id: 3, name: "FreshMart Groceries", cat: "Food", type: "Expense", amt: 3400 },
    { id: 4, name: "Bistro & Coffee", cat: "Food", type: "Expense", amt: 1200 },
    { id: 5, name: "Metro & Cab Pass", cat: "Travel", type: "Expense", amt: 1800 },
    { id: 6, name: "Winter Jacket & Basics", cat: "Shopping", type: "Expense", amt: 3500 },
  ]);

  // Form state
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  // Format currency
  const inr = (value) =>
    "₹" + Number(value).toLocaleString("en-IN");

  // Add transaction
  const addTransaction = (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0 || !note.trim()) {
      alert("Please enter valid transaction details.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      name: note,
      cat: category,
      type: type,
      amt: Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);

    // Clear form
    setAmount("");
    setNote("");
    setType("Expense");
    setCategory("Food");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-background p-8 text-text max-md:p-4">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Transactions
        </h1>

        <p className="mt-2 text-sm text-muted">
          Track your monthly income and spending.
        </p>
      </div>

      {/* Add Transaction Form */}
      <section className="mb-8 rounded-2xl border border-border bg-panel p-6">

        <h2 className="mb-5 text-lg font-bold">
          Add Transaction
        </h2>

        <form
          onSubmit={addTransaction}
          className="grid grid-cols-5 items-end gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1"
        >

          {/* Type */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Type
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-text outline-none focus:border-primary"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-text outline-none focus:border-primary"
            >
              <option value="Salary">Salary</option>
              <option value="Home">Home</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Amount (₹)
            </label>

            <input
              type="number"
              min="1"
              placeholder="e.g. 650"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 font-mono text-sm text-text outline-none focus:border-primary"
            />
          </div>

          {/* Note */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Note
            </label>

            <input
              type="text"
              placeholder="e.g. Dinner with friends"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-text outline-none focus:border-primary"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-3 text-sm font-bold text-background transition hover:brightness-90"
          >
            + Add Transaction
          </button>

        </form>
      </section>

      {/* Transaction History */}
      <section className="rounded-2xl border border-border bg-panel p-5">

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            Transaction History
          </h2>

          <span className="text-xs text-muted">
            {transactions.length} Transactions
          </span>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            {/* Table Header */}
            <thead>
              <tr className="bg-[#263541] text-xs uppercase text-muted">
                <th className="rounded-l-lg p-4">Transaction</th>
                <th className="p-4">Category</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Amount</th>
                <th className="rounded-r-lg p-4 text-center">Action</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>

              {transactions.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border last:border-0 hover:bg-background"
                >

                  <td className="p-4 text-sm font-semibold">
                    {item.name}
                  </td>

                  <td className="p-4 text-sm text-muted">
                    {item.cat}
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
                    {inr(item.amt)}
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={() => deleteTransaction(item.id)}
                      className="rounded-lg border border-border px-3 py-2 text-sm text-muted transition hover:border-danger hover:bg-danger/10 hover:text-danger"
                      title="Delete transaction"
                    >
                      🗑
                    </button>
                  </td>

                </tr>
              ))}

              {transactions.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="p-8 text-center text-sm text-muted"
                  >
                    No transactions found. Add your first transaction.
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

export default Transactions;
