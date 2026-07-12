import apiClient from './api';

export const productService = {


  
async uploadProductImage(file) {
  const form = new FormData();

  form.append("image", file);

  const response = await apiClient.post(
    "http://localhost:4000/upload/product-image",
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return response.data.url;
},

  // Query: Fetch catalog list
  async getProducts() {
    const response = await apiClient({
      data: {
        query: `
          query GetProducts {
            getProducts {
              id
              barcode
              name
              category
              price
              cost
              image
            }
          }
        `
      }
    });
    return response.data.data.getProducts;
  },

  // Query: High-speed POS lookup by barcode
  async getProductByBarcode(barcode) {
    const response = await apiClient({
      data: {
        query: `
          query GetProductByBarcode($barcode: String!) {
            getProductByBarcode(barcode: $barcode) {
              id
              barcode
              name
              price
              category
            }
          }
        `,
        variables: { barcode }
      }
    });
    return response.data.data.getProductByBarcode;
  },

  // Mutation: Create a new product configuration
  async createProduct(productData) {
    console.log(productData.name+" "+ typeof(productData.name));
    //since the enum of category is {Electronics , ....} not  { "Electronics" , ....} 
    const response = await apiClient({
      data: {
        query: `
          mutation CreateProduct($name: String!, $category: String!, $supplierId: Int!, $price: Float!, $cost: Float!, $image: String) {
            createProduct(name: $name, category: $category, supplierId: $supplierId, price: $price, cost: $cost, image: $image) {
              id
              barcode
              name
            }
          }
        `,
        variables: productData
      }
    });
    return response.data.data.createProduct;
  }
};