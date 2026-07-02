const express=require("express");
const adminController=require("../controllers/admin.controller")
const authMiddleware=require("../middleware/auth.middleware")
const adminMiddleware=require("../middleware/admin.middleware")

const router=express.Router()

router.get(
  "/stats",
  authMiddleware,
  adminMiddleware,
  adminController.getAdminStats
);

router.get(
  "/recent-orders",
  authMiddleware,
  adminMiddleware,
  adminController.getRecentOrders
);

module.exports = router;