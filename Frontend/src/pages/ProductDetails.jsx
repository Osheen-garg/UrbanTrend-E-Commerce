import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import Footer from "../components/Footer";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/product/${id}`);
      setProduct(res.data.product);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const increaseQty = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = (productId) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  addToCart(productId, 1);
};

 

  const buyNow = async () => {
    await addToCart();
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        Product not found.
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow p-8">

          {/* Product Image */}

          <div>
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[600px] object-cover rounded-xl"
            />
          </div>

          {/* Product Details */}

          <div>

            <p className="text-gray-500 uppercase tracking-wider">
              {product.category}
            </p>

            <h1 className="text-4xl font-bold mt-2">
              {product.title}
            </h1>

            <p className="text-3xl font-bold mt-6">
              ₹{product.price}
            </p>

            <p
              className={`mt-3 font-medium ${
                product.stock > 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {product.stock > 0
                ? `In Stock`
                : "Out of Stock"}
            </p>

            <hr className="my-6" />

            <h3 className="font-semibold text-xl mb-3">
              Description
            </h3>

            <p className="text-gray-600 leading-7">
              {product.description}
            </p>

            {/* Quantity */}

            <div className="mt-8">

              <h3 className="font-semibold mb-3">
                Quantity
              </h3>

              <div className="flex items-center gap-5">

                <button
                  onClick={decreaseQty}
                  className="border p-2 rounded-lg hover:bg-gray-100"
                >
                  <Minus size={18} />
                </button>

                <span className="text-xl font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={increaseQty}
                  className="border p-2 rounded-lg hover:bg-gray-100"
                >
                  <Plus size={18} />
                </button>

              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-10">

              <button
                onClick={() =>handleAddToCart(product._id)}
                disabled={product.stock === 0}
                className="flex-1 bg-black text-white py-4 rounded-lg flex justify-center items-center gap-3 hover:bg-gray-800 disabled:bg-gray-400"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <button
                onClick={buyNow}
                disabled={product.stock === 0}
                className="flex-1 border border-black py-4 rounded-lg hover:bg-black hover:text-white transition disabled:border-gray-400 disabled:text-gray-400"
              >
                Buy Now
              </button>

            </div>

           

          </div>

        </div>

      </div>
      <Footer/>
    </div>
  );
}

export default ProductDetails;