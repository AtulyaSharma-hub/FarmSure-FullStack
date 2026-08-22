import { useState,useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios";
// import {
//   getData,
//   setData,
//   subscribeToData,
// } from "../utils/farmSureStore";

export default function Contracts({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  

  const [contracts, setContracts] = useState([]);
  const [form, setForm] = useState({
        crop: "",
        farmer: "",
        buyer: "",
        amount: "",
      });
      
      useEffect(() => {
      const loadContracts = async () => {
            try {
              const response = await api.get("/contracts");
              setContracts(response.data);
            } catch (error) {
              console.error(
                "Failed to load contracts:",
                error
              );
            }
          };

          loadContracts();
        }, []);

    const updateStatus = async (id, status) => {
          try {
            const response = await api.patch(
              `/contracts/${id}/status`,
              { status }
            );

            setContracts((currentContracts) =>
              currentContracts.map((contract) =>
                contract._id === id
                  ? response.data
                  : contract
              )
            );
          } catch (error) {
            console.error(
              "Failed to update contract:",
              error
              );
            }
};
        const addContract = async (e) => {
          e.preventDefault();

          try {
            const response = await api.post("/contracts", {
              crop: form.crop,
              farmer: form.farmer,
              buyer: form.buyer,
              amount: form.amount,
              status: "Pending",
            });

            setContracts((current) => [
              response.data,
              ...current,
            ]);

            setForm({
              crop: "",
              farmer: "",
              buyer: "",
              amount: "",
            });
          } catch (error) {
            console.error(
              "Failed to create contract:",
              error.response?.data || error.message
            );
          }
        };

  return (
    <DashboardLayout
        role={role}
        user={user}
        title="Requirements"
        subtitle="Manage crop requirements"
        onLogout={onLogout}
        onNavigate={onNavigate}
        activePage={activePage}
      >
    <div className="page-container">
      <div className="page-content">

        <div className="page-header">
          <h1 className="page-title">
            Contracts
          </h1>

          <p className="page-subtitle">
            Manage your digital crop contracts.
          </p>
        </div>

        <div className="content-card">

          <div className="overflow-x-auto">
                                  {(role === "farmer" || role === "buyer" || role === "admin") && (
                          <div className="content-card mb-6">

                            <div className="content-card-header">
                              <h2 className="content-card-title">
                                Create Contract
                              </h2>
                            </div>

                            <form
                              onSubmit={addContract}
                              className="grid gap-4 md:grid-cols-2"
                            >

                              <div className="form-group">
                                <label>Crop</label>
                                <input
                                  value={form.crop}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      crop: e.target.value,
                                    })
                                  }
                                  placeholder="e.g. Wheat"
                                  required
                                />
                              </div>

                              <div className="form-group">
                                <label>Farmer</label>
                                <input
                                  value={form.farmer}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      farmer: e.target.value,
                                    })
                                  }
                                  placeholder="Farmer name"
                                  required
                                />
                              </div>

                              <div className="form-group">
                                <label>Buyer</label>
                                <input
                                  value={form.buyer}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      buyer: e.target.value,
                                    })
                                  }
                                  placeholder="Buyer name"
                                  required
                                />
                              </div>

                              <div className="form-group">
                                <label>Amount</label>
                                <input
                                  value={form.amount}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      amount: e.target.value,
                                    })
                                  }
                                  placeholder="e.g. ₹1,20,000"
                                  required
                                />
                              </div>

                              <div className="md:col-span-2">
                                <button className="btn-primary">
                                  Create Contract
                                </button>
                              </div>

                            </form>
                          </div>
                        )}
            <table className="data-table">

              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Farmer</th>
                  <th>Buyer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {contracts.map((contract) => (
                  <tr key={contract._id}>

                    <td>{contract.crop}</td>
                    <td>{contract.farmer}</td>
                    <td>{contract.buyer}</td>
                    <td>{contract.amount}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          contract.status === "Active"
                            ? "status-active"
                            : contract.status === "Completed"
                              ? "status-completed"
                              : "status-pending"
                        }`}
                      >
                        {contract.status}
                      </span>
                    </td>

                    <td>
                      {contract.status !== "Completed" && (
                        <button
                          className="btn-secondary"
                          onClick={() =>
                            updateStatus(
                              contract._id,
                              "Completed"
                            )
                          }
                        >
                          Complete
                        </button>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
    </DashboardLayout>
  );
}