import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import { getDashboardData } from "../data/dashboardData";
import { useEffect, useState } from "react";
import {
  subscribeToData,
} from "../utils/farmSureStore";

export default function Dashboard({
  role = "farmer",
  user ,
  onLogout,
  onNavigate,
  activePage,
}) {

  const [data, setData] = useState(null);

const loadDashboard = async () => {
  try {
        const dashboardData =
          await getDashboardData(role);

        setData(dashboardData);
      } catch (error) {
        console.error(
          "Failed to load dashboard:",
          error
        );
      }
    };

    useEffect(() => {
      loadDashboard();
    }, [role]);
    
    if(!data) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          Loading dashboard...
        </div>
      );
    }
  return (
    <DashboardLayout
      role={role}
      user={user}
      title={data.title}
      subtitle={data.subtitle}
      onLogout={onLogout}
       onNavigate={onNavigate}
       activePage={activePage}
    >

      {/* Statistics */}
      <section>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {data.stats.map((stat) => (
            <StatCard
              key={stat.title}
              {...stat}
            />
          ))}

        </div>
      </section>

      {/* Main content */}
      <section className="mt-6 grid gap-6 lg:grid-cols-3">

        {/* Quick Actions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Frequently used FarmSure actions
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {data.quickActions.map((action) => (
              <button
                key={action.page}
                onClick={() => onNavigate(action.page)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:border-green-300 hover:bg-green-50"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {action.label}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Open {action.label.toLowerCase()}
                  </p>
                </div>

                <span className="text-lg text-green-700">
                  →
                </span>
              </button>
            ))}

          </div>
        </div>

        {/* Activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest activity on your account
            </p>
          </div>

          <div className="space-y-5">

            <div className="flex gap-3">
              <span className="mt-1">🌾</span>

              <div>
                <p className="text-sm font-medium text-slate-800">
                  New crop offer created
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  2 hours ago
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1">📄</span>

              <div>
                <p className="text-sm font-medium text-slate-800">
                  Contract updated
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  5 hours ago
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1">💰</span>

              <div>
                <p className="text-sm font-medium text-slate-800">
                  Payment status updated
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Yesterday
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Welcome / Information */}
      <section className="mt-6 rounded-2xl bg-gradient-to-r from-green-700 to-green-600 p-6 text-white shadow-sm">

        <h2 className="text-xl font-bold">
          Welcome to FarmSure 🌱
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-green-50">
          Connect farmers and buyers directly, negotiate better deals,
          create digital contracts and track the entire transaction
          from crop offer to payment completion.
        </p>

      </section>

    </DashboardLayout>
  );
}