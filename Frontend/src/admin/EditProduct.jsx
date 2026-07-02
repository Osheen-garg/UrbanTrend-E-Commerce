import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import api from "../services/api";

function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({});

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/product/${id}`);

      setProduct(res.data.product);

    } catch (err) {
      console.log(err);
    }
  };

  const updateProduct = async (formData) => {
    try {
      setLoading(true);

      await api.put(`/product/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product Updated Successfully");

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
        Edit Product
      </h1>

      <ProductForm
        initialData={product}
        onSubmit={updateProduct}
        loading={loading}
        buttonText="Update Product"
      />

    </div>
  );
}

export default EditProduct;