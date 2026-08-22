const navigation = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "🏠",
  },
  {
    id: "requirements",
    label: "Requirements",
    icon: "📋",
  },
  {
    id: "offers",
    label: "Crop Offers",
    icon: "🌾",
  },
  {
    id: "contracts",
    label: "Contracts",
    icon: "📄",
  },
  {
    id: "deliveries",
    label: "Deliveries",
    icon: "🚚",
  },
  {
    id: "payments",
    label: "Payments",
    icon: "💰",
  },
];

export default function DashboardSidebar({
  role,
   user,
  onLogout,
  onNavigate,
  activePage,
}) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:block">
      <div className="flex h-full min-h-screen flex-col">

        {/* Logo */}
        <div className="border-b border-slate-200 px-6 py-5">
          <h1 className="text-2xl font-bold text-green-700">
            FarmSure
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            {(user?.role || role || "User")
              .charAt(0)
              .toUpperCase() +
              (user?.role || role || "User").slice(1)}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-4 py-5">

          {navigation.map((item, index) => (
            <button
              key={item.label}
               onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                activePage === item.id
                  ? "bg-green-50 text-green-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}

          {/* Admin-only section */}
          {(user?.role || role) === "admin" && (
            <>
              <div className="px-4 pb-2 pt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Administration
              </div>

                              <button
                  onClick={() => onNavigate("users")}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    activePage === "users"
                      ? "bg-green-50 text-green-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  👥
                  User Management
                </button>

              <button onClick={() => onNavigate("settings")}
               className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                        activePage === "settings"
                          ? "bg-green-50 text-green-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`} >
                ⚙️
                Platform Settings
              </button>
            </>
          )}

        </nav>

        {/* Profile */}
        <div className="border-t border-slate-200 p-4">
                    <button
        onClick={onLogout}
        className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
        🚪
        Logout 
        </button>
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 font-semibold text-white">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">
                {user?.name || "User"}
              </p>

              <p className="text-xs capitalize text-slate-500">
                {user?.role || role}
              </p>
            </div>

          </div>
        </div>

      </div>
    </aside>
  );
}