import Contract from "../models/Contract.js";

export const getContracts = async (req, res) => {
      try {
        const contracts = await Contract.find({})
          .sort({ createdAt: -1 });

        res.json(contracts);
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

export const createContract = async (
  req,
  res
) => {
  try {
    const {
      crop,
      farmer,
      buyer,
      amount,
      requirementId,
      offerId,
    } = req.body;

    const contract =
      await Contract.create({
        crop,
        farmer,
        buyer,
        amount,
        requirementId,
        offerId,
        status: "Active",
      });

    res.status(201).json(contract);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateContractStatus =
  async (req, res) => {
    try {
      const contract =
        await Contract.findById(
          req.params.id
        );

      if (!contract) {
        return res.status(404).json({
          message: "Contract not found",
        });
      }

      contract.status =
        req.body.status;

      await contract.save();

      res.json(contract);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };