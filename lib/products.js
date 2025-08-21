import productsData from "../data/products.json";

export function getAllProducts() {
  return productsData;
}

export function getProductById(id) {
  return productsData.find((product) => product.id === id);
}
