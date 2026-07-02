const productModel=require("../models/product.model")
const cartModel=require("../models/cart.model")
const orderModel=require("../models/order.model")


async function createOrder(req, res) {
  try {
    const { addressId } = req.body;

    const cart = await cartModel
      .findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product;

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.title} is out of stock`,
        });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const order = await orderModel.create({
      user: req.user.id,
      address: addressId,
      items: orderItems,
      totalAmount,
      paymentStatus: "Pending",
      orderStatus: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Order created",
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getMyOrders(req, res) {
  try {
    const orders = await orderModel
      .find({
        user: req.user.id,
      })
      .populate("items.product");

    return res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getOrderById(req, res) {
  try {
    const order = await orderModel
      .findById(req.params.id)
      .populate("items.product");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getAllOrders(req, res) {
  try {
    const orders = await orderModel
      .find()
      .populate("user")
      .populate("items.product");

    return res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function updateOrderStatus(req, res) {
  try {
    const { orderStatus } = req.body;

    const order = await orderModel.findByIdAndUpdate(
      req.params.id,
      {
        orderStatus,
      },
      {
        new:true,
        returnDocument: "after"
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteOrder(req,res){
   try {
    const { id } = req.params;

    const order = await orderModel.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    await orderModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder
};