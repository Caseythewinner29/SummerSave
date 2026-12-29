import React from "react";

// Original SummerSave shell colors: slate gradient, emerald accent.
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F6F8FC] to-[#EDF2F9] text-slate-800">
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          background: #F6F8FC;
        }
      `}</style>

      <header className="mx-auto flex max-w-3xl items-center gap-3 px-4 pt-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-xl" aria-hidden="true">
          🌻
        </span>
        <span className="text-lg font-semibold tracking-tight text-slate-900">SummerSave</span>
      </header>

      {children}

      <footer className="mx-auto max-w-3xl px-4 pb-28 pt-4 text-center">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Casey Goldstein. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
