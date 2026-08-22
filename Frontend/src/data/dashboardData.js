import { getData } from "../utils/farmSureStore";
import api from "../api/axios";

const getStoredData = (key) => {
  return getData(key);
};

export const getDashboardData = async (role,user) => {
  const offers = getStoredData("farmSureOffers");
  const requirements = getStoredData("farmSureRequirements");
  const contracts = getStoredData("farmSureContracts");
  const payments = getStoredData("farmSurePayments");
  const deliveries = getStoredData("farmSureDeliveries");
  const userOffers =
  role === "farmer" && user?.id
    ? offers.filter(
        (offer) => offer.farmerId === user.id
      )
    : offers;

const userRequirements =
  role === "buyer" && user?.id
    ? requirements.filter(
        (requirement) =>
          requirement.buyerId === user.id
      )
    : requirements;

  const activeOffers = userOffers.filter(
    (offer) =>
      offer.status === "Available" ||
      offer.status === "Active"
  );

  const activeRequirements = userRequirements.filter(
    (requirement) =>
      requirement.status === "Active"
  );

  const activeContracts = contracts.filter(
    (contract) =>
      contract.status === "Active"
  );

  const pendingPayments = payments.filter(
    (payment) =>
      payment.status === "Pending"
  );

  const activeDeliveries = deliveries.filter(
    (delivery) =>
      delivery.status !== "Delivered"
  );

  if (role === "farmer") {
    return {
      title: "Farmer Dashboard",
      subtitle: "Manage your crops, offers and contracts",

      stats: [
        {
          title: "Active Offers",
          value: activeOffers.length,
          description: "Currently listed",
          icon: "🌾",
        },
        {
          title: "Buyer Requests",
          value: activeRequirements.length,
          description: "Active buyer requirements",
          icon: "📋",
        },
        {
          title: "Active Contracts",
          value: activeContracts.length,
          description: "Currently running",
          icon: "📄",
        },
        {
          title: "Pending Payments",
          value: pendingPayments.length,
          description: "Awaiting completion",
          icon: "💰",
        },
      ],

      quickActions: [
        {
          label: "Create Crop Offer",
          page: "offers",
        },
        {
          label: "Browse Buyer Requirements",
          page: "requirements",
        },
        {
          label: "View Contracts",
          page: "contracts",
        },
        {
          label: "Track Deliveries",
          page: "deliveries",
        },
      ],
    };
  }

  if (role === "buyer") {
    return {
      title: "Buyer Dashboard",
      subtitle: "Manage your crop requirements and purchases",

      stats: [
        {
          title: "Active Requirements",
          value: activeRequirements.length,
          description: "Currently posted",
          icon: "📋",
        },
        {
          title: "Farmer Offers",
          value: activeOffers.length,
          description: "Available crop offers",
          icon: "🌾",
        },
        {
          title: "Active Contracts",
          value: activeContracts.length,
          description: "Currently running",
          icon: "📄",
        },
        {
          title: "Pending Payments",
          value: pendingPayments.length,
          description: "Awaiting completion",
          icon: "💰",
        },
      ],

      quickActions: [
        {
          label: "Create Requirement",
          page: "requirements",
        },
        {
          label: "Browse Farmer Offers",
          page: "offers",
        },
        {
          label: "View Contracts",
          page: "contracts",
        },
        {
          label: "Track Deliveries",
          page: "deliveries",
        },
      ],
    };
  }

  if (role === "admin") {
            const [
            usersResponse,
            contractsResponse,
            paymentsResponse,
          ] = await Promise.all([
            api.get("/users"),
            api.get("/contracts"),
            api.get("/payments"),
          ]);

          const users = usersResponse.data;
          const contracts = contractsResponse.data;
          const payments = paymentsResponse.data;

          const farmers = users.filter(
            (user) => user.role === "farmer"
          );

          const buyers = users.filter(
            (user) => user.role === "buyer"
          );

          const activeContracts = contracts.filter(
            (contract) => contract.status === "Active"
          );

          const pendingPayments = payments.filter(
            (payment) => payment.status === "Pending"
          );

    return {
      title: "Admin Dashboard",
      subtitle: "Monitor and manage the FarmSure platform",

      stats: [
        {
          title: "Total Farmers",
          value: farmers.length,
          description: "Registered farmers",
          icon: "👨‍🌾",
        },
        {
          title: "Total Buyers",
          value: buyers.length,
          description: "Registered buyers",
          icon: "🏢",
        },
        {
          title: "Active Contracts",
          value: activeContracts.length,
          description: "Currently active",
          icon: "📄",
        },
        {
          title: "Pending Payments",
          value: pendingPayments.length,
          description: "Awaiting completion",
          icon: "💰",
        },
      ],

      quickActions: [
        {
          label: "Manage Users",
          page: "users",
        },
        {
          label: "Review Requirements",
          page: "requirements",
        },
        {
          label: "Review Crop Offers",
          page: "offers",
        },
        {
          label: "Platform Settings",
          page: "settings",
        },
      ],
    };
  }

  return {
    title: "Dashboard",
    subtitle: "Welcome to FarmSure",
    stats: [],
    quickActions: [],
  };
};