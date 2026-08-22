import { useState,useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios";
// import {
//   getData,
//   setData,
//   subscribeToData,
// } from "../utils/farmSureStore";



export default function Deliveries({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  const defaultDeliveries = [
  {
    id: 1,
    crop: "Wheat",
    quantity: "30 Quintal",
    destination: "Delhi",

    // Related FarmSure records
    requirementId: 1,
    offerId: 1,
    contractId: 1,

    status: "In Transit",
  },
  {
    id: 2,
    crop: "Rice",
    quantity: "50 Quintal",
    destination: "Panipat",

    requirementId: 2,
    offerId: 2,
    contractId: 2,

    status: "Pending",
  },
];

      const [deliveries, setDeliveries] = useState([]);
      const [form, setForm] = useState({
                crop: "",
                quantity: "",
                destination: "",
              });

      useEffect(() => {
        const loadDeliveries = async () => {
          try {
            const response = await api.get("/deliveries");
            setDeliveries(response.data);
          } catch (error) {
            console.error(
              "Failed to load deliveries:",
              error
            );
          }
        };

        loadDeliveries();
      }, []);

  const updateStatus = async (id, currentStatus) => {
  const newStatus =
    currentStatus === "Pending"
      ? "In Transit"
      : "Delivered";

  try {
    const response = await api.patch(
      `/deliveries/${id}/status`,
      {
        status: newStatus,
      }
    );

    setDeliveries((previous) =>
      previous.map((delivery) =>
        delivery._id === id
          ? response.data
          : delivery
      )
    );
  } catch (error) {
    console.error(
      "Failed to update delivery:",
      error
    );
  }
};
      const addDelivery = async (e) => {
        e.preventDefault();

        try {
          const response = await api.post("/deliveries", {
            crop: form.crop,
            quantity: form.quantity,
            destination: form.destination,
            status: "Pending",
          });

          setDeliveries((current) => [
            response.data,
            ...current,
          ]);

          setForm({
            crop: "",
            quantity: "",
            destination: "",
          });
        } catch (error) {
          console.error(
            "Failed to create delivery:",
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
            Deliveries
          </h1>

          <p className="page-subtitle">
            Track crop deliveries from farm to buyer.
          </p>
        </div>

        <div className="content-card">

          <div className="overflow-x-auto">
            
          <div className="content-card mb-6">

              <div className="content-card-header">
                <h2 className="content-card-title">
                  Create Delivery
                </h2>
              </div>

              <form
                onSubmit={addDelivery}
                className="grid gap-4 md:grid-cols-3"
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
                    placeholder="e.g. 30 Quintal"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Destination</label>
                  <input
                    value={form.destination}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        destination: e.target.value,
                      })
                    }
                    placeholder="e.g. Delhi"
                    required
                  />
                </div>

                <div className="md:col-span-3">
                  <button className="btn-primary">
                    Create Delivery
                  </button>
                </div>

              </form>
            </div>
            <table className="data-table">

              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Quantity</th>
                  <th>Destination</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {deliveries.map((delivery) => (

                  <tr key={delivery._id}>

                    <td>{delivery.crop}</td>

                    <td>{delivery.quantity}</td>

                    <td>{delivery.destination}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          delivery.status === "Delivered"
                            ? "status-completed"
                            : delivery.status === "In Transit"
                              ? "status-active"
                              : "status-pending"
                        }`}
                      >
                        {delivery.status}
                      </span>
                    </td>

                    <td>
                      {delivery.status !== "Delivered" && (
                        <button
                          className="btn-secondary"
                          onClick={() =>
                            updateStatus(delivery._id,delivery.status)
                          }
                        >
                          Update Status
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