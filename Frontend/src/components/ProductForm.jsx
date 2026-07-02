import { useState, useEffect } from "react";

function ProductForm({
  initialData = {},
  onSubmit,
  loading,
  buttonText,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setTitle(initialData.title || "");
      setDescription(initialData.description || "");
      setPrice(initialData.price || "");
      setStock(initialData.stock || "");
      setCategory(initialData.category || "");
      setPreview(initialData.image || "");
    }
  }, [initialData]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("category", category);

    if (image) {
      formData.append("image", image);
    }

    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-xl p-8"
    >
      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="font-medium">Title</label>

          <input
            type="text"
            className="w-full border rounded-lg mt-2 p-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">Category</label>

          <select
            className="w-full border rounded-lg mt-2 p-3"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
            <option>Accessories</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Price</label>

          <input
            type="number"
            className="w-full border rounded-lg mt-2 p-3"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">Stock</label>

          <input
            type="number"
            className="w-full border rounded-lg mt-2 p-3"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>

      </div>

      <div className="mt-6">
        <label className="font-medium">Description</label>

        <textarea
          rows="5"
          className="w-full border rounded-lg mt-2 p-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="mt-6">
        <label className="font-medium">Product Image</label>

        <input
          type="file"
          className="mt-3"
          accept="image/*"
          onChange={handleImage}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="mt-5 w-48 h-48 rounded-lg object-cover border"
          />
        )}
      </div>

      <button
        disabled={loading}
        className="mt-8 bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-400"
      >
        {loading ? "Please Wait..." : buttonText}
      </button>
    </form>
  );
}

export default ProductForm;