import { useMutation, useQuery } from '@tanstack/react-query';
import { ProductService } from 'api';

export const useListProducts = (params, options = {}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => ProductService.listProducts(params),
    ...options,
  });
};

export const useAddProduct = (options = {}) => {
  return useMutation({
    mutationFn: ProductService.addProduct,
    ...options,
  });
};

export const useUpdateProduct = (options = {}) => {
  return useMutation({
    mutationFn: ProductService.updateProduct,
    ...options,
  });
};

export const useDeleteProduct = (options = {}) => {
  return useMutation({
    mutationFn: ProductService.deleteProduct,
    ...options,
  });
};

export const useViewProduct = (product_id, options = {}) => {
  return useQuery({
    queryKey: ['product', product_id],
    queryFn: () => ProductService.viewProduct({ product_id }),
    enabled: !!product_id,
    ...options,
  });
};

export const useUpdateProductStatus = (options = {}) => {
  return useMutation({
    mutationFn: ProductService.updateProductStatus,
    ...options,
  });
};
