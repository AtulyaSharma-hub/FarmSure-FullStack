import { useState,useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios"
// import {
//   getData,
//   setData,
//   subscribeToData,
// } from "../utils/farmSureStore";

export default function Payments({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  


const [payments, setPayments] = useState([]);
const [form, setForm] = useState({
      contract: "",
      amount: "",
      date: "",
    });
          useEffect(() => {
            const loadPayments = async () => {
              try {
                const response = await api.get("/payments");
                setPayments(response.data);
              } catch (error) {
                console.error(
                  "Failed to load payments:",
                  error
                );
              }
            };

            loadPayments();
          }, []);
const addPayment = async (e) => {
        e.preventDefault();

        try {
          const response = await api.post("/payments", {
            contract: form.contract,
            amount: form.amount,
            date: form.date,
            status: "Pending",
          });

          setPayments((current) => [
            response.data,
            ...current,
          ]);

          setForm({
            contract: "",
            amount: "",
            date: "",
          });
        } catch (error) {
          console.error(
            "Failed to create payment:",
            error.response?.data || error.message
          );
        }
};

 const completePayment = async (id) => {
    try {
        const response = await api.patch(
          `/payments/${id}/complete`
        );

        setPayments((previous) =>
          previous.map((payment) =>
            payment._id === id
              ? response.data
              : payment
          )
        );
      } catch (error) {
        console.error(
          "Failed to complete payment:",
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
            Payments
          </h1>

          <p className="page-subtitle">
            Track payments associated with your contracts.
          </p>
        </div>

        <div className="content-card">

          <div className="overflow-x-auto">
                      <div className="content-card mb-6">

              <div className="content-card-header">
                <h2 className="content-card-title">
                  Create Payment
                </h2>
              </div>

              <form
                onSubmit={addPayment}
                className="grid gap-4 md:grid-cols-3"
              >

                <div className="form-group">
                  <label>Contract ID</label>
                  <input
                    value={form.contract}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        contract: e.target.value,
                      })
                    }
                    placeholder="e.g. FS-001"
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

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        date: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="md:col-span-3">
                  <button className="btn-primary">
                    Create Payment
                  </button>
                </div>

              </form>
            </div>
            <table className="data-table">

              <thead>
                <tr>
                  <th>Contract</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {payments.map((payment) => (

                  <tr key={payment._id}>

                    <td>{payment.contract}</td>

                    <td className="font-semibold">
                      {payment.amount}
                    </td>

                    <td>{payment.date}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          payment.status === "Completed"
                            ? "status-completed"
                            : "status-pending"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td>
                      {payment.status === "Pending" && (
                        <button
                          className="btn-primary"
                          onClick={() =>
                            completePayment(payment._id)
                          }
                        >
                          Mark Paid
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