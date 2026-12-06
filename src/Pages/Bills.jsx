
import { useState } from "react";

function Bills() {
  // Initial bills data
  const [bills, setBills] = useState([
    {
      id: 1,
      kind: "EMI",
      name: "Bike Loan EMI",
      amt: 4500,
      due: 5,
    },
    {
      id: 2,
      kind: "Insurance",
      name: "Health Insurance",
      amt: 1800,
      due: 12,
    },
  ]);

  // Form states
  const [kind, setKind] = useState("EMI");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [due, setDue] = useState("");

  // Currency formatter
  const inr = (value) =>
    "₹" + Number(value).toLocaleString("en-IN");

  // Calculate total EMI
  const totalEMI = bills
    .filter((bill) => bill.kind === "EMI")
    .reduce((total, bill) => total + bill.amt, 0);

  // Calculate total insurance
  const totalInsurance = bills
    .filter((bill) => bill.kind === "Insurance")
    .reduce((total, bill) => total + bill.amt, 0);

  // Add new bill
  const addBill = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !amount ||
      Number(amount) <= 0 ||
      !due ||
      Number(due) < 1 ||
      Number(due) > 31
    ) {
      alert("Please enter valid bill details.");
      return;
    }

    const newBill = {
      id: Date.now(),
      kind,
      name: name.trim(),
      amt: Number(amount),
      due: Number(due),
    };

    setBills([...bills, newBill]);

    // Reset form
    setKind("EMI");
    setName("");
    setAmount("");
    setDue("");
  };

  // Delete bill
  const deleteBill = (id) => {
    setBills(bills.filter((bill) => bill.id !== id));
  };

  return (
    <div className="min-h-screen bg-background p-8 text-text max-md:p-4">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          EMIs & Insurance
        </h1>

        <p className="mt-2 text-sm text-muted">
          Keep track of your recurring financial commitments.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-2 gap-5 max-sm:grid-cols-1">

        {/* Total EMI */}
        <div className="rounded-2xl border border-border bg-panel p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wider text-muted">
              TOTAL MONTHLY EMIS
            </p>

            <span className="text-xl text-warning">♟</span>
          </div>

          <h2 className="mt-4 font-mono text-2xl font-bold text-text">
            {inr(totalEMI)}
          </h2>
        </div>

        {/* Total Insurance */}
        <div className="rounded-2xl border border-border bg-panel p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wider text-muted">
              TOTAL MONTHLY INSURANCE
            </p>

            <span className="text-xl text-primary">◉</span>
          </div>

          <h2 className="mt-4 font-mono text-2xl font-bold text-text">
            {inr(totalInsurance)}
          </h2>
        </div>

      </div>

      {/* Add Bill Form */}
      <section className="mb-8 rounded-2xl border border-border bg-panel p-6">

        <h2 className="mb-5 text-lg font-bold">
          Add Bill
        </h2>

        <form
          onSubmit={addBill}
          className="grid grid-cols-5 items-end gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1"
        >

          {/* Bill Type */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Type
            </label>

            <select
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
            >
              <option value="EMI">EMI</option>
              <option value="Insurance">Insurance</option>
            </select>
          </div>

          {/* Bill Name */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Name
            </label>

            <input
              type="text"
              placeholder="e.g. Term Life Insurance"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Amount (₹)
            </label>

            <input
              type="number"
              min="1"
              placeholder="e.g. 1200"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 font-mono text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Due Day */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-muted">
              Due day of month
            </label>

            <input
              type="number"
              min="1"
              max="31"
              placeholder="e.g. 15"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-3 font-mono text-sm outline-none focus:border-primary"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-3 text-sm font-bold text-background transition hover:brightness-90"
          >
            + Add Bill
          </button>

        </form>
      </section>

      {/* Scheduled Bills */}
      <section className="rounded-2xl border border-border bg-panel p-5">

        <h2 className="mb-5 text-lg font-bold">
          Scheduled Bills
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left">

            <thead>
              <tr className="bg-[#263541] text-xs uppercase text-muted">
                <th className="rounded-l-lg p-4">Name</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Amount</th>
                <th className="p-4">Due Date</th>
                <th className="rounded-r-lg p-4 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>

              {bills.map((bill) => (
                <tr
                  key={bill.id}
                  className="border-b border-border last:border-0 hover:bg-background"
                >

                  <td className="p-4 text-sm font-semibold">
                    {bill.name}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        bill.kind === "EMI"
                          ? "bg-warning/15 text-warning"
                          : "bg-primary/15 text-primary"
                      }`}
                    >
                      {bill.kind}
                    </span>
                  </td>

                  <td className="p-4 text-right font-mono text-sm font-bold">
                    {inr(bill.amt)}
                  </td>

                  <td className="p-4 text-sm text-muted">
                    {bill.due}{bill.due === 1 ? "st" : bill.due === 2 ? "nd" : bill.due === 3 ? "rd" : "th"} of every month
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={() => deleteBill(bill.id)}
                      className="rounded-lg border border-border px-3 py-2 text-sm text-muted hover:border-danger hover:bg-danger/10 hover:text-danger"
                      title="Delete bill"
                    >
                      🗑
                    </button>
                  </td>

                </tr>
              ))}

              {bills.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-sm text-muted">
                    No scheduled bills. Add your first bill.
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

export default Bills;
