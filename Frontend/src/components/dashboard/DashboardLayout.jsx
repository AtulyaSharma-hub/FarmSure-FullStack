import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

export default function DashboardLayout({
  role,
  user,
  children,
  title,
  subtitle,
  onLogout,
  onNavigate,
  activePage,
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <DashboardSidebar role={role} onLogout={onLogout}
      user={user}
      onNavigate={onNavigate}
      activePage={activePage} />

      <div className="flex min-w-0 flex-1 flex-col">

        <DashboardHeader
          title={title}
          subtitle={subtitle}
          user={user}
        />

        <main className="flex-1 p-6">
          {children}
        </main>

      </div>

    </div>
  );
}