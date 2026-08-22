import { useEffect, useState } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios";

export default function UserManagement({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error(
        "Failed to load users:",
        error
      );
    }
  };

    useEffect(() => {
      loadUsers();
    }, []);

  const deleteUser = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to remove this user?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/users/${id}`);

    setUsers((currentUsers) =>
      currentUsers.filter(
        (user) => user._id !== id
      )
    );
  } catch (error) {
    console.error(
      "Failed to delete user:",
      error
    );
  }
};

  return (
    <DashboardLayout
      role={role}
      user={user}
      title="User Management"
      subtitle="Manage registered FarmSure users"
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
    >
      <div className="page-container">
        <div className="page-content">

          <div className="page-header">
            <h1 className="page-title">
              User Management
            </h1>

            <p className="page-subtitle">
              View and manage registered Farmers, Buyers and Admins.
            </p>
          </div>

          <div className="content-card">

            <div className="content-card-header">
              <h2 className="content-card-title">
                Registered Users
              </h2>

              <p className="content-card-description">
                {users.length} registered user
                {users.length !== 1 ? "s" : ""}
              </p>
            </div>

            {users.length === 0 ? (
              <div className="empty-state">
                No registered users found.
              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="data-table">

                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {users.map((user) => (
                      <tr key={user._id}>

                        <td className="font-medium">
                          {user.name}
                        </td>

                        <td>
                          {user.email}
                        </td>

                        <td>
                          <span className="role-badge">
                            {user.role}
                          </span>
                        </td>

                        <td>
                          <button
                            className="btn-danger"
                            onClick={() =>
                              deleteUser(user._id)
                            }
                          >
                            Remove
                          </button>
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}