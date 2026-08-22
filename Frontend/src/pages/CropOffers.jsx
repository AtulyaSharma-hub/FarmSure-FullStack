import { useState,useEffect } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../api/axios";
// import {
//   getData,
//   setData,
//   subscribeToData,
// } from "../utils/farmSureStore";


export default function CropOffers({
  role,
  user,
  onLogout,
  onNavigate,
  activePage,
}) {
  

  const [offers, setOffers] = useState([]);

  const [form, setForm] = useState({
    crop: "",
    quantity: "",
    price: "",
  });
  useEffect(() => {
          const loadOffers = async () => {
            try {
              const response = await api.get("/offers");
              setOffers(response.data);
            } catch (error) {
              console.error(
                "Failed to load offers:",
                error
              );
            }
          };

          loadOffers();
        }, []);


  const addOffer = async (e) => {
      e.preventDefault();

      try {
          const response = await api.post("/offers", {
            crop: form.crop,
            quantity: form.quantity,
            price: form.price,
          });

          setOffers((previous) => [
            response.data,
            ...previous,
          ]);

          setForm({
            crop: "",
            quantity: "",
            price: "",
          });
        } catch (error) {
          console.error(
            "Failed to create offer:",
            error.response?.data?.message ||
              error.message
          );
        }
};

//   useEffect(() => {
//   const syncOffers = () => {
//     const updated =
//       JSON.parse(
//         localStorage.getItem("farmSureOffers")
//       ) || [];

//     setOffers(updated);
//   };

//    const newOffer = {
//   id: Date.now(),
//   ...form,
//   farmer: user.name,
//   farmerId: user.id,
//   status: "Available",
//   };

//   window.addEventListener(
//     "storage",
//     syncOffers
//   );

//   return () => {
//     window.removeEventListener(
//       "storage",
//       syncOffers
//     );
//   };
// }, []);

  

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
            Crop Offers
          </h1>

          <p className="page-subtitle">
            Browse and manage crop offers from farmers.
          </p>
        </div>

        {role === "farmer" && (
          <div className="content-card mb-6">

            <div className="content-card-header">
              <h2 className="content-card-title">
                Create Crop Offer
              </h2>
            </div>

            <form
              onSubmit={addOffer}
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
                  placeholder="e.g. 50 Quintal"
                  required
                />
              </div>

              <div className="form-group">
                <label>Price</label>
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

              <div className="md:col-span-3">
                <button className="btn-primary">
                  Publish Crop Offer
                </button>
              </div>

            </form>
          </div>
        )}

        <div className="content-card">

          <div className="content-card-header">
            <h2 className="content-card-title">
              Available Crop Offers
            </h2>
          </div>

          <div className="overflow-x-auto">

            <table className="data-table">

              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Farmer</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {offers.map((offer) => (
                  <tr key={offer._id}>
                    <td>{offer.crop}</td>
                    <td>{offer.quantity}</td>
                    <td>{offer.price}</td>
                    <td>{offer.farmer?.name || "Unknown Farmer"}</td>
                    <td>
                      <span className="status-badge status-active">
                        {offer.status}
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