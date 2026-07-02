const usermodel=require("../models/user.model")
const productModel=require("../models/product.model")
const orderModel=require("../models/order.model")

async function getAdminStats(req, res) {
  try {
    const totalUsers = await usermodel.countDocuments();

    const totalProducts =
      await productModel.countDocuments();

    const totalOrders =
      await orderModel.countDocuments();

    const paidOrders = await orderModel.find({
      paymentStatus: "Paid",
    });

    const totalRevenue = paidOrders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    res.status(200).json({
      success: true,

      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getRecentOrders(req, res) {
  try {
    const orders = await orderModel.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("user");

    res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  getAdminStats,
  getRecentOrders
};