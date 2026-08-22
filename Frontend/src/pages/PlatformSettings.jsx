import { useEffect, useState } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";

export default function PlatformSettings({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("farmSureTheme") === "dark"
  );

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);

    localStorage.setItem(
      "farmSureTheme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <DashboardLayout
      role={role}
      user={user}
      title="Platform Settings"
      subtitle="Manage FarmSure platform preferences"
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
    >
      <div className="page-container">
        <div className="page-content">

          {/* <div className="page-header">
            <h1 className="page-title">
              Platform Settings
            </h1>

            <p className="page-subtitle">
              Configure the appearance and behaviour of FarmSure.
            </p>
          </div>

          <div className="content-card">

            <div className="settings-row">

              <div>
                <h2 className="content-card-title">
                  Appearance
                </h2>

                <p className="content-card-description">
                  Switch between light and dark mode.
                </p>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`theme-toggle ${
                  darkMode ? "theme-toggle-active" : ""
                }`}
              >
                <span>
                  {darkMode ? "🌙 Dark" : "☀️ Light"}
                </span>

                <span
                  className={`toggle-circle ${
                    darkMode ? "toggle-circle-active" : ""
                  }`}
                />
              </button>

            </div>

          </div> */}

        </div>
      </div>
    </DashboardLayout>
  );
}