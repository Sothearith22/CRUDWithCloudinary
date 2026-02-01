import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../service/ProductService";

export const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 useEffect(() => {
  // Use a variable to track if the component is still mounted
  let isMounted = true;

  const fetchProduct = async () => {
    try {
      const data = await getProducts();
      
      if (isMounted) {

        const results = Array.isArray(data) ? data : (data?.products ?? []);
        setProducts(results);
      }
    } catch (err) {
      if (isMounted) {
        console.error(err);
        setError("Failed to fetch products: " + err.message);
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  fetchProduct();

  return () => {
    isMounted = false;
  };
}, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-blue-600 text-lg">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

        <div className="flex justify-between mb-4">
          <h2 className="text-2xl font-bold">Product List</h2>
          <Link
            to="/create"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Add Product
          </Link>
        </div>

        <table className="w-full border">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Price</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="border-t text-center">
                  <td className="p-2">{p.id}</td>
                  <td className="p-2">{p.name}</td>
                  <td className="p-2 text-green-600">${p.price}</td>
                  <td className="p-2">{p.qty ?? "-"}</td>
                  <td className="p-2 space-x-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)} 
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-gray-400 text-center">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
};
