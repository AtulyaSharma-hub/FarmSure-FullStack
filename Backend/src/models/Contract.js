import mongoose from "mongoose";

const contractSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
    },

    farmer: {
      type: String,
      required: true,
    },

    buyer: {
      type: String,
      required: true,
    },

    amount: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Active",
        "Completed",
        "Cancelled",
      ],
      default: "Pending",
    },

    requirementId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Requirement",
    },

    offerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CropOffer",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Contract",
  contractSchema
);