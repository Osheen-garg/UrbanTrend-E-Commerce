
const express=require("express");
const authMiddleware=require("../middleware/auth.middleware")
const cartController=require("../controllers/cart.controller")
const router=express.Router();

router.post("/add",authMiddleware,cartController.addToCart)
router.get("/",authMiddleware,cartController.getCart)
router.put("/update/:productId",authMiddleware,cartController.updateCart)
router.delete("/remove/:productId",authMiddleware,cartController.removeFromCart)

module.exports=router;
