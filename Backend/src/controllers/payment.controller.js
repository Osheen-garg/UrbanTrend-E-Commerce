const razorpay=require("../config/razorpay")
const crypto=require('crypto')
const cartModel=require("../models/cart.model")
const productModel=require("../models/product.model")
const orderModel=require("../models/order.model")



async function createPaymentOrder(req, res) {
  try {
    const { orderId } = req.body;

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const options = {
      amount: order.totalAmount * 100,
      currency: "INR",
      receipt: `receipt_${order._id}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Save Razorpay Order ID
    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    return res.status(200).json({
      success: true,
      razorpayOrder,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function verifyPayment(req, res) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Invalid Payment",
      });
    }

    // Find existing pending order
    const order = await orderModel.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Update payment details
    order.paymentStatus = "Paid";
    order.orderStatus = "Confirmed";
    order.razorpayPaymentId = razorpay_payment_id;

    await order.save();

    // Reduce stock
    for (const item of order.items) {
      await productModel.findByIdAndUpdate(
        item.product,
        {
          $inc: {
            stock: -item.quantity,
          },
        }
      );
    }

    // Clear cart
    await cartModel.findOneAndUpdate(
      { user: order.user },
      {
        items: [],
      }
    );

    return res.status(200).json({
      success: true,
      message: "Payment Verified Successfully",
      order,
    });

  } catch (error) {
  console.error(error);

  return res.status(500).json({
    success: false,
    message: error.message,
    error,
  });

  }
}

module.exports={
    verifyPayment,
    createPaymentOrder
}