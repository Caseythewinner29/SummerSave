import React from "react";

// Calm, neutral shell: warm off-white background, white cards, one muted
// sage accent, no gradients or glows.
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800">
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          background: #FAF9F6;
        }
      `}</style>

      <header className="mx-auto flex max-w-3xl items-center gap-3 px-4 pt-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4E8E0] text-xl" aria-hidden="true">
          🌻
        </span>
        <span className="text-lg font-semibold tracking-tight text-stone-900">SummerSave</span>
      </header>

      {children}

      <footer className="mx-auto max-w-3xl px-4 pb-28 pt-4 text-center">
        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} Casey Goldstein. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
