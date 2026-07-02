import {
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
const [recentOrders, setRecentOrders] = useState([]);
  useEffect(() => {
    fetchDashboard();
    fetchRecentOrders();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/stats");
      console.log(res.data.stats)
      setDashboard(res.data.stats);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRecentOrders = async () => {
  try {
    const res = await api.get("/admin/recent-orders");
      console.log(res.data)
    setRecentOrders(res.data.orders);
  } catch (error) {
    console.log(error);
  }
};
  

  const cards = [
    {
      title: "Products",
      value: dashboard.totalProducts,
      icon: <Package size={28} />,
    },
    {
      title: "Orders",
      value: dashboard.totalOrders,
      icon: <ShoppingCart size={28} />,
    },
    {
      title: "Users",
      value: dashboard.totalUsers,
      icon: <Users size={28} />,
    },
    {
      title: "Revenue",
      value: `₹${dashboard.totalRevenue}`,
      icon: <IndianRupee size={28} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2 text-lg">
          Welcome back! Manage your UrbanThread store.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-4 text-gray-900">
                  {card.value}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-white">
                {card.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Bottom Section */}
     <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mt-4">

  <h2 className="text-xl font-semibold mb-5">
    Recent Orders
  </h2>

  {recentOrders.length === 0 ? (

    <div className="text-center py-8 text-gray-500">
      No recent orders found.
    </div>

  ) : (

    <div className="overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>
            <th className="text-left px-4 py-3">Order ID</th>
            <th className="text-left px-4 py-3">Customer</th>
            <th className="text-left px-4 py-3">Amount</th>
            <th className="text-left px-4 py-3">Payment</th>
            <th className="text-left px-4 py-3">Status</th>
            <th className="text-left px-4 py-3">Date</th>
          </tr>

        </thead>

        <tbody>

          {recentOrders.map((order) => (

            <tr
              key={order._id}
              className="border-b hover:bg-gray-50"
            >

              <td className="px-4 py-3 font-medium">
                {order.orderId || order._id.slice(-6).toUpperCase()}
              </td>

              <td className="px-4 py-3">
                {order.user?.name}
              </td>

              <td className="px-4 py-3 font-semibold">
                ₹{order.totalAmount}
              </td>

              <td className="px-4 py-3">

                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.paymentStatus === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {order.paymentStatus}
                </span>

              </td>

              <td className="px-4 py-3">

                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.orderStatus === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.orderStatus === "Cancelled"
                      ? "bg-red-100 text-red-700"
                      : order.orderStatus === "Shipped"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.orderStatus}
                </span>

              </td>

              <td className="px-4 py-3 text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )}

</div>

    </div>
  );
}

export default Dashboard;