import { api } from "./api";

// GET products
export const getProducts = async () => {
  try {
    const response = await api.get("/product");
    let products = await response.data.products;

    if(response.status == 200){
      return products;
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// CREATE product
export const createProduct = async (data) => {
  try {
    const response = await api.post("/product", data);

    if (response.status === 201 || response.status === 200) {
      return true;
    }
    return false;
  } catch (error) {
   
    console.error("Error creating product:", error.response?.data || error);
    throw error;
  }
};

// DELETE product
export const deleteProduct = async (id) => {
  try {
    const response = await api.delete(`/product/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};
