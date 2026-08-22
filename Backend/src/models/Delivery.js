import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
    },

    quantity: {
      type: String,
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    requirementId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Requirement",
    },

    offerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CropOffer",
    },

    contractId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contract",
      required: false,
    },

    status: {
      type: String,
      enum: ["Pending", "In Transit", "Delivered"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Delivery",
  deliverySchema
);