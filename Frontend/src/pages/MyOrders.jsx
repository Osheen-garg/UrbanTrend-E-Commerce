import { useEffect, useState } from "react";
import api from "../services/api";
import { Package } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/my-order");

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-semibold">
          Loading Orders...
        </h2>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <Package size={80} className="text-gray-400" />

        <h2 className="text-3xl font-bold mt-5">
          No Orders Yet
        </h2>

        <p className="text-gray-500 mt-2">
          Looks like you haven't placed any order.
        </p>

        <Link
          to="/products"
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-5">

        <h1 className="text-4xl font-bold mb-8">
          My Orders
        </h1>

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow mb-8 overflow-hidden"
          >
            {/* Header */}

            <div className="bg-black text-white p-5 flex flex-wrap justify-between gap-5">

              <div>
                <p className="text-sm text-gray-300">
                  Order ID
                </p>

                <p className="font-semibold">
                  {order._id}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-300">
                  Ordered On
                </p>

                <p>
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-300">
                  Payment
                </p>

                <span
                  className={`font-semibold ${
                    order.paymentStatus === "Paid"
                      ? "text-green-400"
                      : "text-yellow-300"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>

              <div>
                <p className="text-sm text-gray-300">
                  Status
                </p>

                <span
                  className={`font-semibold ${
                    order.orderStatus === "Delivered"
                      ? "text-green-400"
                      : order.orderStatus === "Cancelled"
                      ? "text-red-400"
                      : "text-yellow-300"
                  }`}
                >
                  {order.orderStatus}
                </span>
              </div>

            </div>

            {/* Products */}

            <div className="p-6">

              {order.items.map((item) => (

                <div
                  key={item._id}
                  className="flex gap-5 border-b py-5 last:border-none"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">

                    <h3 className="text-xl font-semibold">
                      {item.product.title}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      Quantity : {item.quantity}
                    </p>

                    <p className="text-lg font-bold mt-2">
                      ₹{item.price}
                    </p>

                  </div>

                </div>

              ))}

              <div className="flex justify-end mt-6">

                <div className="text-right">

                  <h3 className="text-2xl font-bold">
                    Total : ₹{order.totalAmount}
                  </h3>

                </div>

              </div>

            </div>

          </div>
        ))}

      </div>
      <Footer/>
    </div>
  );
}

export default MyOrders;