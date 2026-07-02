const express = require("express");

const router = express.Router();
const authMiddleware=require("../middleware/auth.middleware")
const paymentController=require("../controllers/payment.controller")

router.post(
  "/create-order",
  authMiddleware,
  paymentController.createPaymentOrder
);

router.post(
  "/verify",
  authMiddleware,
  paymentController.verifyPayment
);

module.exports = router;