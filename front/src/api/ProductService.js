import client from 'libs/HttpClient';

class ProductService {
  static listProducts(params) {
    return client.get(`products/list`, { params });
  }
  
  static addProduct(request) {
    return client.post('products/add', request);
  }
  
  static updateProduct(request) {
    return client.put('products/update', request);
  }
  
  static deleteProduct(request) {
    return client.delete('products/delete', request);
  }
  
  static viewProduct({ product_id }) {
    return client.get(`products/get/${product_id}`);
  }
  
  static updateProductStatus(request) {
    return client.put(`products/update-status/`, request);
  }
}

export { ProductService };
