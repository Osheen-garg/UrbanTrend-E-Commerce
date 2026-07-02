import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import api from "../services/api";

function AddProduct() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const createProduct = async (formData) => {
    try {
      setLoading(true);

      await api.post("/product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product Added Successfully");

      navigate("/admin/products");

    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Add Product
      </h1>

      <ProductForm
        onSubmit={createProduct}
        loading={loading}
        buttonText="Add Product"
      />

    </div>
  );
}

export default AddProduct;