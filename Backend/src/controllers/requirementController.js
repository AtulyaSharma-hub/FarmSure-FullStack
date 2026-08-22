import Requirement from "../models/Requirement.js";

export const getRequirements = async (req, res) => {
  try {
    const requirements =
      await Requirement.find({
        status: "Active",
      })
        .populate(
          "buyer",
          "name email role"
        )
        .sort({ createdAt: -1 });

    res.json(requirements);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createRequirement = async (
  req,
  res
) => {
  try {
    if (req.user.role !== "buyer") {
      return res.status(403).json({
        message: "Only buyers can create requirements",
      });
    }

    const {
      crop,
      quantity,
      price,
      location,
    } = req.body;

    const requirement =
      await Requirement.create({
        crop,
        quantity,
        price,
        location,
        buyer: req.user.id,
      });

    const populated =
      await requirement.populate(
        "buyer",
        "name email role"
      );

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateRequirement = async (
  req,
  res
) => {
  try {
    const requirement =
      await Requirement.findById(
        req.params.id
      );

    if (!requirement) {
      return res.status(404).json({
        message: "Requirement not found",
      });
    }

    if (
      requirement.buyer.toString() !==
        req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    Object.assign(
      requirement,
      req.body
    );

    await requirement.save();

    res.json(requirement);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteRequirement = async (
  req,
  res
) => {
  try {
    const requirement =
      await Requirement.findById(
        req.params.id
      );

    if (!requirement) {
      return res.status(404).json({
        message: "Requirement not found",
      });
    }

    if (
      requirement.buyer.toString() !==
        req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    await requirement.deleteOne();

    res.json({
      message: "Requirement deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};