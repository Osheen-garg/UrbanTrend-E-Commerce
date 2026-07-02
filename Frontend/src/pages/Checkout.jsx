import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import Footer from "../components/Footer";

function Checkout() {
  const navigate = useNavigate();

  const { cart, fetchCart, clearCart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAddresses();
    fetchCart();
  }, []);

  const fetchAddresses = async () => {
    try {
    const res = await api.get("/address/");

    const addressList = res.data.addresses;

   if (addressList.length === 0) {
  setAddresses([]);
  return;
}

    setAddresses(addressList);
    setSelectedAddress(addressList[0]._id);
  } catch (error) {
    console.log(error);
    toast.error("Failed to load addresses");
  }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>

        <Link
          to="/products"
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const subtotal = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  const handlePayment = async () => {
    try {
       if (addresses.length === 0) {
      toast.info("Please add a delivery address first.");
      navigate("/address");
      return;
    }
      if (!selectedAddress) {
        toast.error("Please select an address");
        return;
      }

      setLoading(true);

      // STEP 1 : Create Order

      const orderRes = await api.post("/orders/create", {
        addressId: selectedAddress,
      });

      const order = orderRes.data.order;

      // STEP 2 : Create Razorpay Order

      const paymentRes = await api.post(
        "/payment/create-order",
        {
          orderId: order._id,
        }
      );

      const razorpayOrder = paymentRes.data.razorpayOrder;
      console.log("Razorpay Key:", import.meta.env.VITE_RAZORPAY_KEY_ID);




      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency,

        name: "UrbanThread",

        description: "Order Payment",

     
        order_id: razorpayOrder.id,

        handler: async function (response) {
          try {
            await api.post("/payment/verify", {
              razorpay_order_id:
                response.razorpay_order_id,

              razorpay_payment_id:
                response.razorpay_payment_id,

              razorpay_signature:
                response.razorpay_signature,
            });

            toast.success("Payment Successful");

            clearCart();

            navigate("/orders");

          } catch (error) {
            console.log(error);

            toast.error("Payment Verification Failed");
          }
        },

        prefill: {
          name: "",
          email: "",
          contact: "",
        },

        theme: {
          color: "#000000",
        },
      };
console.log(options);
      const razorpay = new window.Razorpay(options);
      console.log(razorpay)
      razorpay.open();

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT */}

          <div className="lg:col-span-2">

            <div className="flex justify-between items-center mb-5">
  <h2 className="text-2xl font-semibold">
    Select Address
  </h2>

  <Link
    to="/address"
    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
  >
    + Add Address
  </Link>
</div>
            <div className="space-y-5">

              {addresses.length === 0 ? (
    <div className="bg-white rounded-xl shadow p-8 text-center">
      <p className="text-gray-600 text-lg">
        No delivery address found.
      </p>

      <Link
        to="/address"
        className="inline-block mt-5 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
      >
        Add Address
      </Link>
    </div>
  ) : 
              (addresses.map((address) => (

                <label
                  key={address._id}
                  className={`block bg-white rounded-xl shadow p-5 cursor-pointer border-2 ${
                    selectedAddress === address._id
                      ? "border-black"
                      : "border-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    className="mr-3"
                    checked={
                      selectedAddress === address._id
                    }
                    onChange={() =>
                      setSelectedAddress(address._id)
                    }
                  />

                  <span className="font-bold">
                    {address.fullName}
                  </span>

                  <p className="mt-2">
                    {address.street}
                  </p>

                  <p>
                    {address.city}, {address.state}
                  </p>

                  <p>{address.pincode}</p>

                  <p>{address.phone}</p>

                </label>

              )))}

            </div>

            <h2 className="text-2xl font-semibold mt-10 mb-5">
              Cart Items
            </h2>

            <div className="space-y-5">

              {cart.items.map((item) => (

                <div
                  key={item.product._id}
                  className="bg-white rounded-xl shadow p-5 flex gap-5"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-24 h-24 rounded-lg object-cover"
                  />

                  <div className="flex-1">

                    <h3 className="font-semibold">
                      {item.product.title}
                    </h3>

                    <p className="text-gray-500">
                      Qty : {item.quantity}
                    </p>

                  </div>

                  <h3 className="font-bold text-xl">
                    ₹
                    {item.product.price *
                      item.quantity}
                  </h3>

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Total Items</span>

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

            <hr />

            <div className="flex justify-between mt-5 text-2xl font-bold">

              <span>Total</span>

              <span>₹{subtotal}</span>

            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-8 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition"
            >
              {loading
                ? "Processing..."
                : "Proceed to Payment"}
            </button>

          </div>

        </div>

      </div>
     <Footer/>
    </div>
  );
}

export default Checkout;