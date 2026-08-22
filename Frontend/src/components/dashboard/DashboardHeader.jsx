import { useEffect, useState } from "react";

export default function DashboardHeader({
  title,
  subtitle,
  user,
}) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);

    const style = document.createElement("style");
    style.dataset.farmSureDarkMode = "true";
    style.textContent = `
      body.dark-mode { background: #0f172a; color: #e2e8f0; }
      body.dark-mode .bg-white { background-color: #1e293b; }
      body.dark-mode .text-slate-900 { color: #f8fafc; }
      body.dark-mode .text-slate-500 { color: #cbd5e1; }
      body.dark-mode .text-green-700 { color: #86efac; }
      body.dark-mode .border-slate-200 { border-color: #475569; }
      body.dark-mode .hover\\:bg-slate-50:hover { background-color: #334155; }
    `;
    document.head.appendChild(style);

    return () => {
      document.body.classList.remove("dark-mode");
      style.remove();
    };
  }, [isDarkMode]);

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          {subtitle}
        </p>
              {user && (
        <p className="mt-2 text-sm font-medium text-green-700">
          Welcome back, {user.name} 👋
        </p>
      )}
      </div>

      {/* <div className="flex items-center">
        <button
          type="button"
          aria-pressed={isDarkMode}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => setIsDarkMode((currentMode) => !currentMode)}
          className="relative h-8 w-14 rounded-full bg-slate-300 transition-colors hover:bg-slate-400 dark:bg-slate-600"
        > Toggle {isDarkMode ? "Light Mode" : "Dark Mode"}
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${
              isDarkMode ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
      </div> */}

    </header>
  );
}

// farmSureStore.js — single synchronization mechanism
// 3. DashboardLayout/Sidebar/Header — shared live UI + username
// 4. Requirements/CropOffers — persistent synchronized data
// 5. Contracts/Deliveries/Payments — persistent synchronized status
// 6. dashboardData.js — actual statistics