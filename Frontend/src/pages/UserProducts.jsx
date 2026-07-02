import { useEffect, useState } from "react";

import { Search, ShoppingCart } from "lucide-react";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { Link, useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";


function UserProducts() {
  const { addToCart } = useCart();
const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate();
  const [search, setSearch] = useState("");
const initialCategory =
  searchParams.get("category") || "All";

const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 8;

  useEffect(() => {
    fetchProducts();
  }, [page, search, category, sort]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const sortValue =
        sort === "low"
          ? "price"
          : sort === "high"
          ? "-price"
          : "";

      const res = await api.get("/product", {
        params: {
          keyword: search,
          category: category === "All" ? "" : category,
          sort: sortValue,
          page,
          limit,
        },
      });

      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const urlCategory =
    searchParams.get("category") || "All";

  setCategory(urlCategory);
  setPage(1);
}, [searchParams]);

const handleAddToCart = (productId) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  addToCart(productId, 1);
};
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Banner */}

      <div className="bg-black text-white py-16 text-center">

        <h1 className="text-5xl font-bold">
          Our Collection
        </h1>

        <p className="mt-4 text-gray-300">
          Discover the latest fashion from UrbanThread.
        </p>

      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Filters */}

        <div className="grid md:grid-cols-4 gap-5 mb-10">

          {/* Search */}

          <div className="relative">

            <Search
              className="absolute left-4 top-4 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search Products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full border rounded-lg py-3 pl-11 pr-4 focus:ring-2 focus:ring-black outline-none"
            />

          </div>

          {/* Category */}

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="border rounded-lg p-3"
          >
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
            <option>Accessories</option>
          </select>

          {/* Sort */}

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="border rounded-lg p-3"
          >
            <option value="">Sort By</option>
            <option value="low">Price : Low to High</option>
            <option value="high">Price : High to Low</option>
          </select>

          <button
            onClick={fetchProducts}
            className="bg-black text-white rounded-lg"
          >
            Search
          </button>

        </div>

        {/* Loading */}

        {loading ? (
          <div className="text-center text-xl py-20">
            Loading Products...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-20 text-center">

            <h2 className="text-3xl font-bold">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-4">
              Try changing your search or filters.
            </p>

          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
                >

                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-80 object-cover"
                  />

                  <div className="p-5">

                    <h2 className="font-bold text-xl line-clamp-1">
                      {product.title}
                    </h2>

                    <p className="text-gray-500 mt-1 capitalize">
                      {product.category}
                    </p>

                    <div className="flex justify-between items-center mt-4">

                      <span className="text-2xl font-bold">
                        ₹{product.price}
                      </span>

                      <span
                        className={`text-sm ${
                          product.stock > 0
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {product.stock > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>

                    </div>

                    <div className="flex gap-3 mt-6">

                      <Link
                        to={`/product/${product._id}`}
                        className="flex-1 border border-black text-center py-2 rounded-lg hover:bg-black hover:text-white transition"
                      >
                        View
                      </Link>

                      <button
                        onClick={() =>
                          handleAddToCart(product._id)
                        }
                        disabled={product.stock === 0}
                        className={`flex-1 py-3 rounded-lg flex justify-center items-center gap-2 transition ${
                          product.stock > 0
                            ? "bg-black text-white hover:bg-gray-800"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        {product.stock > 0
                          ? "Add to Cart"
                          : "Out of Stock"}
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>

            {/* Pagination */}

            <div className="flex justify-center items-center gap-4 mt-10">

              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-5 py-2 bg-black text-white rounded disabled:bg-gray-300"
              >
                Previous
              </button>

              <span className="font-semibold">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-5 py-2 bg-black text-white rounded disabled:bg-gray-300"
              >
                Next
              </button>

            </div>

          </>
        )}

      </div>
      <Footer/>
    </div>
  );
}

export default UserProducts;