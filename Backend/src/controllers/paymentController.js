import Payment from "../models/Payment.js";

export const getPayments = async (
  req,
  res
) => {
  try {
    const payments =
      await Payment.find()
        .populate("contractId")
        .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createPayment = async (
  req,
  res
) => {
  try {
    const payment =
      await Payment.create(req.body);

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const completePayment =
  async (req, res) => {
    try {
      const payment =
        await Payment.findById(
          req.params.id
        );

      if (!payment) {
        return res.status(404).json({
          message: "Payment not found",
        });
      }

      payment.status = "Completed";

      await payment.save();

      res.json(payment);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };