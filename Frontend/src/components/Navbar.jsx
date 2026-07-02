import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiMenu,
  FiX,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cart, clearCart } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = isAuthenticated
    ? cart?.items?.length || 0
    : 0;

  const handleLogout = () => {
    clearCart();
    logout();
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold tracking-wide"
          >
            UrbanThread
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">

            <Link
              to="/"
              className="hover:text-gray-600"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="hover:text-gray-600"
            >
              Products
            </Link>

            <Link
              to="/orders"
              className="hover:text-gray-600"
            >
              Orders
            </Link>

            <Link
              to="/cart"
              className="relative"
            >
              <FiShoppingCart size={22} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                Logout
              </button>
            ) : (
              <Link to="/login">
                <FiUser size={22} />
              </Link>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <FiX size={28} />
            ) : (
              <FiMenu size={28} />
            )}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 space-y-4">

            <Link
              to="/"
              className="block"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/products"
              className="block"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>

            <Link
              to="/orders"
              className="block"
              onClick={() => setMenuOpen(false)}
            >
              Orders
            </Link>

            <Link
              to="/cart"
              className="block"
              onClick={() => setMenuOpen(false)}
            >
              Cart ({cartCount})
            </Link>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="bg-black text-white px-4 py-2 rounded-lg w-full"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="block"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;