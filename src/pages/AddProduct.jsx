import React, { useState } from "react"; 
import { createProduct } from "../service/ProductService";
import { useNavigate } from "react-router-dom";

export const AddProduct = () => {
  const redirect = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCreate = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    setError(null);

    try {
      //  Gather data from form
      const data = new FormData(e.target);

      console.log("Submitting:", Object.fromEntries(data.entries()));

      let status = await createProduct(data);
      
      if (status) {
        redirect('/');
      }
    } catch (err) {
      console.error("Product Error", err);

      //  Handle the 422 Validation Error
      if (err.response && err.response.status === 422) {
        const serverErrors = err.response.data.errors;
        const message = Object.values(serverErrors).flat().join(", ");
        setError(`Validation Failed: ${message}`);
      } else {
        setError("Failed to add product. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleCreate} 
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Add Product</h2>

        {error && (
          <div className="bg-red-50 text-red-600 p-2 mb-4 rounded border border-red-200 text-sm">
            {error}
          </div>
        )}

        {/* IMPORTANT: Ensure 'name' attributes match your Database columns exactly */}
        <div className="mb-3">
          <label className="text-sm font-semibold">Product Name</label>
          <input name="name" className="w-full p-2 border rounded" placeholder="Product Name" required />
        </div>

        <div className="mb-3">
          <label className="text-sm font-semibold">Price</label>
          <input name="price" type="number" step="0.01" className="w-full p-2 border rounded" placeholder="Price" required />
        </div>

        <div className="mb-3">
          <label className="text-sm font-semibold">Quantity</label>
          <input name="qty" type="number" className="w-full p-2 border rounded" placeholder="Quantity" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white px-4 py-2 rounded ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"}`}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};