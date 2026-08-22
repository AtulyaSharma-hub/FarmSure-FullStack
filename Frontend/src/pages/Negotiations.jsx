import { useState, useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import {
  getData,
  setData,
  subscribeToData,
  STORAGE_KEYS,
  initStorage,
} from "../utils/farmSureStore";

const createContractFromNegotiation = (negotiation, requirement) => {
  const contractId = Date.now();
  const contract = {
    id: contractId,
    crop: negotiation.crop,
    quantity: negotiation.quantity,
    price: negotiation.price,
    farmer: negotiation.farmerName,
    farmerId: negotiation.farmerId,
    buyer: negotiation.buyerName,
    buyerId: negotiation.buyerId,
    amount: negotiation.price,
    status: "Active",
    negotiationId: negotiation.id,
    requirementId: negotiation.requirementId,
    createdAt: new Date().toISOString(),
  };

  const delivery = {
    id: contractId + 1,
    crop: negotiation.crop,
    quantity: negotiation.quantity,
    destination: requirement?.location || "TBD",
    requirementId: negotiation.requirementId,
    offerId: negotiation.offerId || null,
    contractId,
    status: "Pending",
  };

  const payment = {
    id: contractId + 2,
    contract: `FS-${contractId}`,
    contractId,
    amount: negotiation.price,
    date: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    status: "Pending",
  };

  const contracts = getData(STORAGE_KEYS.CONTRACTS, []);
  const deliveries = getData(STORAGE_KEYS.DELIVERIES, []);
  const payments = getData(STORAGE_KEYS.PAYMENTS, []);

  setData(STORAGE_KEYS.CONTRACTS, [...contracts, contract]);
  setData(STORAGE_KEYS.DELIVERIES, [...deliveries, delivery]);
  setData(STORAGE_KEYS.PAYMENTS, [...payments, payment]);

  return contract;
};

export default function Negotiations({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  const [negotiations, setNegotiations] = useState(() =>
    initStorage(STORAGE_KEYS.NEGOTIATIONS, [])
  );
  const [requirements, setRequirements] = useState(() =>
    getData(STORAGE_KEYS.REQUIREMENTS, [])
  );

  const [form, setForm] = useState({
    requirementId: "",
    quantity: "",
    price: "",
  });

  useEffect(() => {
    return subscribeToData(() => {
      setNegotiations(getData(STORAGE_KEYS.NEGOTIATIONS, []));
      setRequirements(getData(STORAGE_KEYS.REQUIREMENTS, []));
    });
  }, []);

  const activeRequirements = requirements.filter(
    (req) => req.status === "Active"
  );

  const visibleNegotiations =
    role === "farmer"
      ? negotiations.filter((n) => n.farmerId === user?.id)
      : role === "buyer"
        ? negotiations.filter((n) => n.buyerId === user?.id)
        : negotiations;

  const submitNegotiation = (e) => {
    e.preventDefault();

    const requirement = requirements.find(
      (req) => req.id === Number(form.requirementId)
    );

    if (!requirement) return;

    const newNegotiation = {
      id: Date.now(),
      requirementId: requirement.id,
      crop: requirement.crop,
      quantity: form.quantity,
      price: form.price,
      farmerId: user.id,
      farmerName: user.name,
      buyerId: requirement.buyerId,
      buyerName: requirement.buyer,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const updated = [...negotiations, newNegotiation];
    setNegotiations(updated);
    setData(STORAGE_KEYS.NEGOTIATIONS, updated);

    setForm({ requirementId: "", quantity: "", price: "" });
  };

  const acceptNegotiation = (negotiation) => {
    const requirement = requirements.find(
      (req) => req.id === negotiation.requirementId
    );

    createContractFromNegotiation(negotiation, requirement);

    const updatedNegotiations = negotiations.map((n) => {
      if (n.id === negotiation.id) {
        return { ...n, status: "Accepted" };
      }
      if (
        n.requirementId === negotiation.requirementId &&
        n.status === "Pending"
      ) {
        return { ...n, status: "Rejected" };
      }
      return n;
    });

    const updatedRequirements = requirements.map((req) =>
      req.id === negotiation.requirementId
        ? { ...req, status: "Under Contract" }
        : req
    );

    setNegotiations(updatedNegotiations);
    setRequirements(updatedRequirements);
    setData(STORAGE_KEYS.NEGOTIATIONS, updatedNegotiations);
    setData(STORAGE_KEYS.REQUIREMENTS, updatedRequirements);
  };

  const rejectNegotiation = (id) => {
    const updated = negotiations.map((n) =>
      n.id === id ? { ...n, status: "Rejected" } : n
    );
    setNegotiations(updated);
    setData(STORAGE_KEYS.NEGOTIATIONS, updated);
  };

  return (
    <DashboardLayout
      role={role}
      user={user}
      title="Negotiations"
      subtitle="Negotiate price and quantity for crop requirements"
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
    >
      <div className="page-container">
        <div className="page-content">
          <div className="page-header">
            <h1 className="page-title">Negotiations</h1>
            <p className="page-subtitle">
              {role === "farmer"
                ? "Propose your price and quantity against buyer requirements."
                : role === "buyer"
                  ? "Review and respond to farmer proposals on your requirements."
                  : "Monitor all negotiations on the platform."}
            </p>
          </div>

          {role === "farmer" && (
            <div className="content-card mb-6">
              <div className="content-card-header">
                <h2 className="content-card-title">Make a Proposal</h2>
              </div>

              <form
                onSubmit={submitNegotiation}
                className="grid gap-4 md:grid-cols-3"
              >
                <div className="form-group">
                  <label>Buyer Requirement</label>
                  <select
                    value={form.requirementId}
                    onChange={(e) =>
                      setForm({ ...form, requirementId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select requirement</option>
                    {activeRequirements.map((req) => (
                      <option key={req.id} value={req.id}>
                        {req.crop} — {req.quantity} — {req.location}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Your Quantity</label>
                  <input
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({ ...form, quantity: e.target.value })
                    }
                    placeholder="e.g. 50 Quintal"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Your Price</label>
                  <input
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    placeholder="e.g. ₹2400 / Quintal"
                    required
                  />
                </div>

                <div className="md:col-span-3">
                  <button className="btn-primary" type="submit">
                    Submit Proposal
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="content-card">
            <div className="content-card-header">
              <h2 className="content-card-title">
                {role === "farmer"
                  ? "My Proposals"
                  : role === "buyer"
                    ? "Proposals on My Requirements"
                    : "All Negotiations"}
              </h2>
            </div>

            {visibleNegotiations.length === 0 ? (
              <div className="empty-state">No negotiations yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Crop</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Farmer</th>
                      <th>Buyer</th>
                      <th>Status</th>
                      {role === "buyer" && <th>Action</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleNegotiations.map((item) => (
                      <tr key={item.id}>
                        <td>{item.crop}</td>
                        <td>{item.quantity}</td>
                        <td>{item.price}</td>
                        <td>{item.farmerName}</td>
                        <td>{item.buyerName}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              item.status === "Accepted"
                                ? "status-completed"
                                : item.status === "Rejected"
                                  ? "status-pending"
                                  : "status-active"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        {role === "buyer" && (
                          <td>
                            {item.status === "Pending" && (
                              <div className="flex gap-2">
                                <button
                                  className="btn-primary"
                                  onClick={() => acceptNegotiation(item)}
                                >
                                  Accept
                                </button>
                                <button
                                  className="btn-secondary"
                                  onClick={() => rejectNegotiation(item.id)}
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </td>
                        )}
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
