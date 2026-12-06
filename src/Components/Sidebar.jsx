
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: "▦" },
  { name: "Transactions", path: "/transactions", icon: "▤" },
  { name: "Budget & Spending", path: "/budget", icon: "◷" },
  { name: "EMIs & Insurance", path: "/bills", icon: "▣" },
  { name: "Investments", path: "/investments", icon: "↗" },
  { name: "AI Assistant", path: "/ai-assistant", icon: "✧" },
];

function Sidebar({ monthlyOutflow = 32800 }) {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[250px] flex-col border-r border-border bg-panel p-5 max-md:static max-md:h-auto max-md:w-full">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-background">
          F
        </div>

        <div>
          <h1 className="text-lg font-bold text-text">
            FinPilot
          </h1>
          <p className="text-xs text-muted">
            Personal Finance Tracker
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-2 max-md:flex-row max-md:overflow-x-auto">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-primary text-background"
                  : "text-muted hover:bg-background hover:text-text"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}

      </nav>

      {/* Monthly Outflow */}
      <div className="mt-6 rounded-2xl border border-border bg-background p-4 max-md:hidden">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          Monthly Outflow
        </p>

        <h2 className="mt-3 font-mono text-2xl font-bold text-text">
          ₹{monthlyOutflow.toLocaleString("en-IN")}
        </h2>

        <p className="mt-2 text-xs text-muted">
          Expenses + EMIs & Insurance
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
