import React from "react";
import { NavLink } from "react-router-dom";
import { Wallet, Receipt } from "lucide-react";

export default function NavBar() {
  const base =
    "flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors";

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#D7E2F0] bg-[#F6F8FC]/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${base} ${isActive ? "text-emerald-600" : "text-slate-400"}`
          }
        >
          <Wallet className="h-5 w-5" />
          Earnings
        </NavLink>
        <NavLink
          to="/spending"
          className={({ isActive }) =>
            `${base} ${isActive ? "text-emerald-600" : "text-slate-400"}`
          }
        >
          <Receipt className="h-5 w-5" />
          Spending
        </NavLink>
      </div>
    </nav>
  );
}