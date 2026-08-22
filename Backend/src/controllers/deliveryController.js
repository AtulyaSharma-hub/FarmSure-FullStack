import Delivery from "../models/Delivery.js";
import Requirement from "../models/Requirement.js";
import CropOffer from "../models/CropOffer.js";
import Contract from "../models/Contract.js";

export const getDeliveries = async (
  req,
  res
) => {
  try {
    const deliveries =
      await Delivery.find()
        .populate("contractId")
        .sort({ createdAt: -1 });

    res.json(deliveries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createDelivery = async (
  req,
  res
) => {
  try {
    const delivery =
      await Delivery.create(req.body);

    res.status(201).json(delivery);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateDeliveryStatus =
  async (req, res) => {
    try {
      const delivery =
        await Delivery.findById(
          req.params.id
        );

      if (!delivery) {
        return res.status(404).json({
          message: "Delivery not found",
        });
      }

      const newStatus =
        req.body.status;

      delivery.status = newStatus;

      await delivery.save();

      // Existing FarmSure behavior:
      // when delivered, fulfill associated
      // requirement and offer.
      if (newStatus === "Delivered") {
        if (delivery.requirementId) {
          await Requirement.findByIdAndUpdate(
            delivery.requirementId,
            {
              status: "Fulfilled",
            }
          );
        }

        if (delivery.offerId) {
          await CropOffer.findByIdAndUpdate(
            delivery.offerId,
            {
              status: "Fulfilled",
            }
          );
        }

        if (delivery.contractId) {
          await Contract.findByIdAndUpdate(
            delivery.contractId,
            {
              status: "Completed",
            }
          );
        }
      }

      res.json(delivery);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };