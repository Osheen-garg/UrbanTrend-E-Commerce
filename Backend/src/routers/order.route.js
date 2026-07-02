const express=require("express");
const authMiddleware=require("../middleware/auth.middleware")
const adminMiddleware=require("../middleware/admin.middleware")
const orderController=require("../controllers/order.controller")
const router=express.Router()

router.post("/create",authMiddleware,orderController.createOrder)
router.get("/my-order",authMiddleware,orderController.getMyOrders);
router.get("/:id",authMiddleware,orderController.getOrderById)

router.get("/admin/all",authMiddleware,adminMiddleware,orderController.getAllOrders)
router.put("/admin/:id",authMiddleware,adminMiddleware,orderController.updateOrderStatus)
router.delete("/admin/:id",authMiddleware,adminMiddleware,orderController.deleteOrder)




module.exports=router