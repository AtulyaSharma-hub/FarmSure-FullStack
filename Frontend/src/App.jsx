import { useEffect,useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Requirements from "./pages/Requirements";
import CropOffers from "./pages/CropOffers";
import Contracts from "./pages/Contracts";
import Deliveries from "./pages/Deliveries";
import Payments from "./pages/Payments";
import UserManagement from "./pages/UserManagement";
import PlatformSettings from "./pages/PlatformSettings";

// const savedTheme = localStorage.getItem("farmSureTheme") || "light";

// document.body.classList.toggle(
//   "dark-mode",
//   savedTheme === "dark"
// );

export default function App() {

  useEffect(() => {
  const applyTheme = () => {
    const savedTheme =
      localStorage.getItem("farmSureTheme") || "light";

    document.body.classList.toggle(
      "dark-mode",
      savedTheme === "dark"
    );
  };

  applyTheme();

  window.addEventListener("storage", applyTheme);

  return () => {
    window.removeEventListener("storage", applyTheme);
  };
}, []);


  const [currentUser, setCurrentUser] = useState(() => {
  const storedUser =
    localStorage.getItem("farmSureUser");

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("farmSureUser");
    localStorage.removeItem("farmSureRole");
    return null;
  }
});

const [userRole, setUserRole] = useState(() => {
  const storedUser =
    localStorage.getItem("farmSureUser");

  if (!storedUser) {
    return null;
  }

  try {
    const user = JSON.parse(storedUser);
    return user?.role || null;
  } catch {
    return null;
  }
});

  const [showRegister, setShowRegister] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  
  const handleLogout = () => {
  localStorage.removeItem("farmSureRole");
  localStorage.removeItem("farmSureUser");

  setUserRole(null);
  setCurrentUser(null);
  setActivePage("dashboard");
  setShowRegister(false);
};

  if (!userRole && showRegister) {
  return (
    <Register
      onLogin={() => setShowRegister(false)}
              />
                  );
                    }

  if (!userRole) {
    return (
        <Login
           onLogin={(user) => {
  if (!user || !user.role) {
    return;
  }

  localStorage.setItem(
    "farmSureUser",
    JSON.stringify(user)
  );

  localStorage.setItem(
    "farmSureRole",
    user.role
  );

  setCurrentUser(user);
  setUserRole(user.role);
  setActivePage("dashboard");
}}

    onRegister={() => setShowRegister(true)}
/>
    );
  }

  const pageProps = {
  role: userRole,
  user: currentUser,
  onLogout: handleLogout,
  onNavigate: setActivePage,
  activePage,
};
if (
  (activePage === "users" || activePage === "settings") &&
  userRole !== "admin"
) {
  return (
    <Dashboard
      {...pageProps}
      activePage="dashboard"
    />
  );
}


if (activePage === "users"  && userRole === "admin") {
  return <UserManagement {...pageProps} />;
}

if (activePage === "settings"  && userRole === "admin") {
  return <PlatformSettings {...pageProps} />;
}

if (activePage === "requirements") {
  return <Requirements {...pageProps} />;
}

if (activePage === "offers") {
  return <CropOffers {...pageProps} />;
}

if (activePage === "contracts") {
  return <Contracts {...pageProps} />;
}

if (activePage === "deliveries") {
  return <Deliveries {...pageProps} />;
}

if (activePage === "payments") {
  return <Payments {...pageProps} />;
}

return (
  <Dashboard
    {...pageProps}
  />
);
}