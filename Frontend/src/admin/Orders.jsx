import { useEffect, useState } from "react";
import { Trash2, Search } from "lucide-react";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/admin/all");
      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/orders/admin/${id}`);

      setOrders((prev) =>
        prev.filter((order) => order._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, orderStatus) => {
    try {
      await api.put(`/orders/admin/${id}`, {
        orderStatus,
      });

      // optimistic UI update
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id
            ? { ...order, orderStatus }
            : order
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const filteredOrders = orders.filter((order) =>
    order._id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Orders
        </h1>
        <p className="text-gray-500 mt-1">
          Manage all customer orders
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search
          size={18}
          className="absolute left-4 top-4 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* Loading */}
      {loading ? (
        <div className="text-center py-20 text-lg">
          Loading Orders...
        </div>

      ) : orders.length === 0 ? (

        <div className="bg-white rounded-2xl shadow border border-gray-200 py-20 text-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            No Orders Found
          </h2>
          <p className="text-gray-500 mt-3">
            Orders will appear here once customers place them.
          </p>
        </div>

      ) : filteredOrders.length === 0 ? (

        <div className="bg-white rounded-2xl shadow border border-gray-200 py-20 text-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            No Matching Orders
          </h2>
          <p className="text-gray-500 mt-3">
            Try a different search keyword.
          </p>
        </div>

      ) : (

        <div className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">Order ID</th>
                <th className="px-6 py-4 text-left">Customer</th>
                <th className="px-6 py-4 text-left">Total</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-t hover:bg-gray-50"
                >

                  {/* Order ID */}
                  <td className="px-6 py-4 font-medium">
                    {order._id.slice(-6).toUpperCase()}
                  </td>

                  {/* Customer */}
                  <td className="px-6 py-4">
                    {order.user?.name || "Guest"}
                  </td>

                  {/* Total */}
                  <td className="px-6 py-4 font-semibold">
                    ₹{order.totalAmount}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        updateStatus(
                          order._id,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-center">

                      <button
                        onClick={() =>
                          deleteOrder(order._id)
                        }
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
}

export default Orders;