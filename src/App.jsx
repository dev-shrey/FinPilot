
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import Transactions from "./Pages/Transaction";
import Budget from "./Pages/Budget";
import Investments from "./Pages/Investments";
import Bills from "./Pages/Bills";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">

        <Sidebar />

        <main className="ml-[250px] min-h-screen max-md:ml-0">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions/>}/>
            <Route path="/budget" element={<Budget />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
