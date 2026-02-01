import React, { useEffect, useState } from "react";
import Swal from "sweetalert2"; // Import SweetAlert2
import {
  createProduct,
  deleteProduct,
  getProducts,
} from "../service/ProductService";

export const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    qty: "",
  });

  const fetchProduct = async () => {
    try {
      const data = await getProducts();
      const results = Array.isArray(data) ? data : (data?.products ?? []);
      setProducts(results);
    } catch (err) {
      //Use the err object properly
      setError(`Failed to fetch products: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct(newProduct);
      
      // SweetAlert Success
      Swal.fire({
        icon: "success",
        title: "Created!",
        text: "Product added successfully.",
        timer: 2000,
        showConfirmButton: false,
      });

      setIsModalOpen(false);
      setNewProduct({ name: "", price: "", qty: "" });
      fetchProduct();
    } catch (err) {
      // SweetAlert Error
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to create product.",err,
      });
    }
  };

  // Fixed: handle delete with confirmation
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await deleteProduct(id);
        Swal.fire("Deleted!", "Product has been deleted.", "success");
        fetchProduct();
      } catch (err) {
        Swal.fire("Error!", "Could not delete product.", "error",err);
      }
    }
  };

  if (loading) {
    return <div className="text-center mt-20 text-blue-600 font-semibold">Loading...</div>;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500 font-bold">{error}</p>
      </div>
    );
  }

  return (
    <div className="h-auto bg-gray-100 p-6 relative">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between mb-4">
          <h2 className="text-2xl font-bold">Product List</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            + Add Product
          </button>
        </div>

        <table className="w-full border">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-2 text-center">ID</th>
              <th className="p-2 text-center">Name</th>
              <th className="p-2 text-center">Price</th>
              <th className="p-2 text-center">Qty</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="border-t text-center hover:bg-gray-50">
                  <td className="p-2">{p.id}</td>
                  <td className="p-2">{p.name}</td>
                  <td className="p-2 text-green-600">${p.price}</td>
                  <td className="p-2">{p.qty ?? "-"}</td>
                  <td className="p-2 space-x-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)} // Used the new handleDelete
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-400">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL OVERLAY */}
  {isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    {/* Backdrop */}
    <div
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={() => setIsModalOpen(false)}
    />

    {/* Modal */}
    <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-[fadeIn_0.2s_ease-out]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">
          Add New Product
        </h3>
        <button
          onClick={() => setIsModalOpen(false)}
          className="text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Product Name
          </label>
          <input
            type="text"
            required
            placeholder="Enter product name"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-500/30 outline-none"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Price ($)
          </label>
          <input
            type="number"
            required
            placeholder="0.00"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-500/30 outline-none"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Quantity
          </label>
          <input
            type="number"
            placeholder="Optional"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-500/30 outline-none"
            value={newProduct.qty}
            onChange={(e) =>
              setNewProduct({ ...newProduct, qty: e.target.value })
            }
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 shadow transition"
          >
            Save Product
          </button>
        </div>

      </form>
    </div>
  </div>
)}

    </div>
  );
};