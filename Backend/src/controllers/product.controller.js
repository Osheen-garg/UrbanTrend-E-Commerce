const productModel=require("../models/product.model")
const cloudinary=require("../config/cloudinary")

async function createProduct(req,res){
    try {
    const {
      title,
      description,
      price,
      stock,
      category,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const result = await cloudinary.uploader.upload(
      req.file.path,
      {
        folder: "ecommerce_products",
      }
    );

    const product = await productModel.create({
      title,
      description,
      price,
      stock,
      category: category.toLowerCase(),

      image: result.secure_url,
      public_id: result.public_id,
    });

    return res.status(201).json({
      success: true,
      product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

async function getAllProducts(req, res) {
  try {
    let {
      keyword,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
      sort,
    } = req.query;
    console.log(req.query);
console.log(req.query.category);
    page = Number(page);
    limit = Number(limit);

    const filter = {};

    // 🔍 Search by title
    if (keyword) {
      filter.title = {
        $regex: keyword.trim(),
        $options: "i",
      };
    }

    // 📂 Category filter
   if (category && category.trim() !== "") {
  filter.category = {
    $regex: `^${category.trim()}$`,
    $options: "i",
  };
}

    // 💰 Price filter
  if (minPrice !== undefined && minPrice !== "") {
  filter.price = {
    ...filter.price,
    $gte: Number(minPrice),
  };
}

if (maxPrice !== undefined && maxPrice !== "") {
  filter.price = {
    ...filter.price,
    $lte: Number(maxPrice),
  };
}

    const skip = (page - 1) * limit;

    // 🚀 Base query
    let query = productModel.find(filter);

    // 📊 Sorting (safe default)
    if (sort) {
      query = query.sort(sort);
    } else {
      query = query.sort({ createdAt: -1 }); // default newest first
    }

    // 📄 Pagination
    query = query.skip(skip).limit(limit);
console.log("Filter:", filter);
    // 🚀 Execute both queries in parallel (faster)
    const [products, totalProducts] = await Promise.all([
      query,
      productModel.countDocuments(filter),
    ]);
  

    return res.status(200).json({
      success: true,
      totalProducts,
      currentPage: page,
      totalPages: Math.ceil(totalProducts / limit),
      products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getProductbyId(req,res){
    try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function updateProduct(req, res) {
  try {
    const productId = req.params.id;
    const updates = req.body;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let image = product.image;
    let public_id = product.public_id;

    if (req.file) {
      // Delete old image from Cloudinary
      if (product.public_id) {
        await cloudinary.uploader.destroy(product.public_id);
      }

      // Upload new image
      const result = await cloudinary.uploader.upload(
        req.file.path,
        {
          folder: "ecommerce_products",
        }
      );

      image = result.secure_url;
      public_id = result.public_id;
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      productId,
      {
        $set: {
          title: updates.title,
          description: updates.description,
          price: updates.price,
          stock: updates.stock,
          category: updates.category.toLowerCase(),
          image,
          public_id,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Product not updated: " + err.message,
    });
  }
}

async function deleteProduct(req,res){
     try {
    const product = await productModel.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await cloudinary.uploader.destroy(
      product.public_id
    );

    await productModel.findByIdAndDelete(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Product deleted",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getCategories(req, res) {
  try {
    const categories = await productModel.distinct("category");

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getRandomProducts(req, res) {
  try {
    const products = await productModel.aggregate([
      {
        $match: {
          stock: { $gt: 0 } // Optional: only show products in stock
        }
      },
      {
        $sample: {
          size: 8
        }
      }
    ]);

    res.status(200).json({
      success: true,
      products,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports={
    createProduct,
    getAllProducts,
    getProductbyId,
    updateProduct,
    deleteProduct,
    getCategories,
    getRandomProducts
}