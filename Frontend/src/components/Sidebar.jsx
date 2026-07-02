import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate=useNavigate();
  const handleLogout = async () => {
  await logout();
  navigate("/admin/login");
};

  const menus = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      title: "Products",
      path: "/admin/products",
      icon: <Package size={20} />,
    },
    {
      title: "Orders",
      path: "/admin/orders",
      icon: <ShoppingCart size={20} />,
    },
  
  ];

  return (
    <aside className="w-64 bg-black text-white min-h-screen">

      <div className="text-3xl font-bold text-center py-8 border-b border-gray-700">
        UrbanThread
      </div>

      <nav className="mt-8">

        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 hover:bg-gray-800 ${
                isActive ? "bg-gray-800" : ""
              }`
            }
          >
            {menu.icon}

            {menu.title}
          </NavLink>
        ))}

      </nav>

      <button
        onClick={handleLogout} 
        className="flex items-center gap-3 px-6 py-4 w-full hover:bg-red-600 mt-10"
      >
        <LogOut size={20} />

        Logout
      </button>

    </aside>
  );
}

export default Sidebar;