const express = require("express");

const router = express.Router();
const authMiddleware=require("../middleware/auth.middleware")
const addressController=require("../controllers/address.controller")

router.post("/add", authMiddleware, addressController.addAddress);

router.get("/", authMiddleware,addressController.getAddresses);

router.put("/:id", authMiddleware,addressController.updateAddress);

router.delete("/:id", authMiddleware,addressController.deleteAddress);

module.exports = router;