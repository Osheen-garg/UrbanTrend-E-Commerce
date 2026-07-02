import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import Footer from "../components/Footer";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    loading,
    updateCart,
    removeFromCart,
  } = useCart();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading Cart...
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <ShoppingBag size={90} className="text-gray-400" />

        <h2 className="text-3xl font-bold mt-6">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mt-3">
          Looks like you haven't added anything yet.
        </p>

        <Link
          to="/products"
          className="mt-8 bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const subtotal = cart.items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="bg-gray-50 min-h-screen py-10">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cart.items.map((item) => (

              <div
                key={item.product._id}
                className="bg-white rounded-xl shadow p-5 flex gap-5"
              >

                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-36 h-36 object-cover rounded-lg"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-semibold">
                    {item.product.title}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {item.product.category}
                  </p>

                  <p className="text-2xl font-bold mt-3">
                    ₹{item.product.price}
                  </p>

                  <div className="flex items-center gap-4 mt-6">

                    <button
  onClick={() => {
    if (item.quantity > 1) {
      updateCart(item.product._id, item.quantity - 1);
    }
  }}
  disabled={item.quantity === 1}
  className={`border rounded-lg p-2 ${
    item.quantity === 1
      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
      : "hover:bg-gray-100"
  }`}
>
  <Minus size={18} />
</button>

                    <span className="font-semibold text-lg">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateCart(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                      className="border rounded-lg p-2 hover:bg-gray-100"
                    >
                      <Plus size={18} />
                    </button>

                  </div>

                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.product._id)
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={22} />
                </button>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Items</span>
              <span>{cart.items.length}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span className="text-green-600">
                FREE
              </span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-8 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>
     <Footer/>
    </div>
  );
}

export default Cart;