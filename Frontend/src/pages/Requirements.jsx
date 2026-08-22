import { useState,useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios";
// import {
//   getData,
//   setData,
//   subscribeToData,
// } from "../utils/farmSureStore";


export default function Requirements({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  const defaultRequirements = [
  {
    id: 1,
    crop: "Wheat",
    quantity: "50 Quintal",
    price: "₹2400 / Quintal",
    location: "Panipat",
    status: "Active",
    buyer: "Demo Buyer",
    buyerId: "demo-buyer",
  },
  {
    id: 2,
    crop: "Rice",
    quantity: "100 Quintal",
    price: "₹2800 / Quintal",
    location: "Karnal",
    status: "Active",
    buyer: "Demo Buyer",
    buyerId: "demo-buyer",
  },
];

const [requirements, setRequirements] = useState([]);

  useEffect(() => {
      const loadRequirements = async () => {
        try {
          const response = await api.get("/requirements");
          setRequirements(response.data);
        } catch (error) {
          console.error(
            "Failed to load requirements:",
            error
          );
        }
      };

      loadRequirements();
    }, []);

  const [form, setForm] = useState({
    crop: "",
    quantity: "",
    price: "",
    location: "",
  });

  const addRequirement = async(e) => {
    e.preventDefault();

    try {
        const response = await api.post("/requirements", {
          crop: form.crop,
          quantity: form.quantity,
          price: form.price,
          location: form.location,
        });

        setRequirements((previous) => [
          response.data,
          ...previous,
        ]);

        setForm({
          crop: "",
          quantity: "",
          price: "",
          location: "",
        });
      } catch (error) {
        console.error(
          "Failed to create requirement:",
          error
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
            {role === "buyer"
              ? "My Requirements"
              : "Buyer Requirements"}
          </h1>

          <p className="page-subtitle">
            {role === "buyer"
              ? "Create and manage your crop requirements."
              : "Browse crop requirements posted by buyers."}
          </p>
        </div>

        {role === "buyer" && (
          <div className="content-card mb-6">

            <div className="content-card-header">
              <h2 className="content-card-title">
                Create Requirement
              </h2>
            </div>

            <form
              onSubmit={addRequirement}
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
                <label>Quantity</label>
                <input
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      quantity: e.target.value,
                    })
                  }
                  placeholder="e.g. 50 Quintal"
                  required
                />
              </div>

              <div className="form-group">
                <label>Expected Price</label>
                <input
                  value={form.price}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: e.target.value,
                    })
                  }
                  placeholder="e.g. ₹2400 / Quintal"
                  required
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  value={form.location}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      location: e.target.value,
                    })
                  }
                  placeholder="e.g. Panipat"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <button className="btn-primary">
                  Create Requirement
                </button>
              </div>

            </form>
          </div>
        )}

        <div className="content-card">

          <div className="content-card-header">
            <h2 className="content-card-title">
              Available Requirements
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table">

              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Quantity</th>
                  <th>Expected Price</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requirements.map((item) => (
                  <tr key={item._id}>
                    <td>{item.crop}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price}</td>
                    <td>{item.location}</td>
                    <td>
                      <span className="status-badge status-active">
                        {item.status}
                      </span>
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