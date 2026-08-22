import CropOffer from "../models/CropOffer.js";

export const getOffers = async (req, res) => {
  try {
    const offers = await CropOffer.find({
      status: "Available",
    })
      .populate(
        "farmer",
        "name email role"
      )
      .sort({ createdAt: -1 });

    res.json(offers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createOffer = async (
  req,
  res
) => {
  try {
    if (req.user.role !== "farmer") {
      return res.status(403).json({
        message: "Only farmers can create offers",
      });
    }

    const {
      crop,
      quantity,
      price,
    } = req.body;

    const offer =
      await CropOffer.create({
        crop,
        quantity,
        price,
        farmer: req.user.id,
      });

    const populated =
      await offer.populate(
        "farmer",
        "name email role"
      );

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateOffer = async (
  req,
  res
) => {
  try {
    const offer =
      await CropOffer.findById(
        req.params.id
      );

    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    if (
      offer.farmer.toString() !==
        req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    Object.assign(offer, req.body);

    await offer.save();

    res.json(offer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteOffer = async (
  req,
  res
) => {
  try {
    const offer =
      await CropOffer.findById(
        req.params.id
      );

    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    if (
      offer.farmer.toString() !==
        req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    await offer.deleteOne();

    res.json({
      message: "Offer deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};