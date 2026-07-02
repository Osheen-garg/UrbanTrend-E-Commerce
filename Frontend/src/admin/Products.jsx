import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import api from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔍 filters
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // 📄 pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async (currentPage = 1) => {
    try {
      setLoading(true);

      const res = await api.get("/product", {
  params: {
    keyword,
    category,
    minPrice,
    maxPrice,
    page: currentPage,
    limit: 10,
  },
});
  
      setProducts(res.data.products);
      setPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(1);
  }, []);

  // 🔍 search trigger
  const handleSearch = () => {
    setPage(1);
    fetchProducts(1);
  };

  // 📦 delete product
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/product/${id}`);
      fetchProducts(page);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-gray-500">Manage your products</p>
        </div>

        <Link
          to="/admin/products/add"
          className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">

        {/* Keyword */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full pl-10 py-2 border rounded"
          />
        </div>

        {/* Category */}
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded px-3 py-2"
        />

        {/* Min Price */}
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="border rounded px-3 py-2"
        />

        {/* Max Price */}
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border rounded px-3 py-2"
        />

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="bg-black text-white rounded px-4 py-2"
        >
          Apply
        </button>

      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center py-20">Loading...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No products found
        </div>
      ) : (

        <>
          {/* TABLE */}
          <div className="bg-white shadow rounded overflow-hidden">

            <table className="w-full">

              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Image</th>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-left">Price</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t">

                    <td className="p-3">
                      <img
                        src={product.image}
                        className="w-14 h-14 rounded object-cover"
                      />
                    </td>

                    <td className="p-3">{product.title}</td>
                    <td className="p-3">{product.category}</td>
                    <td className="p-3">₹{product.price}</td>

                    <td className="p-3">
                      <div className="flex justify-center gap-3">

                        <Link
                          to={`/admin/products/edit/${product._id}`}
                          className="p-2 bg-gray-200 rounded"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          onClick={() => deleteProduct(product._id)}
                          className="p-2 bg-red-500 text-white rounded"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

          {/* PAGINATION */}
          <div className="flex justify-center items-center gap-4 mt-6">

            <button
              disabled={page === 1}
              onClick={() => fetchProducts(page - 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Prev
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => fetchProducts(page + 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Products;``