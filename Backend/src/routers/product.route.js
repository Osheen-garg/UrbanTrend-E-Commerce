const productController=require("../controllers/product.controller")
const authMiddleware=require("../middleware/auth.middleware")
const adminMiddleware=require("../middleware/admin.middleware")
const upload=require("../middleware/multer.middleware")
const express=require("express");

const router=express.Router();

router.get("/random",productController.getRandomProducts)
router.get("/categories",productController.getCategories);
router.get("/",productController.getAllProducts);
router.get("/:id",productController.getProductbyId);


router.post("/",authMiddleware,adminMiddleware,upload.single("image"),productController.createProduct);
router.put("/:id",authMiddleware,adminMiddleware,upload.single("image"),productController.updateProduct);
router.delete("/:id",authMiddleware,adminMiddleware,productController.deleteProduct);



module.exports=router