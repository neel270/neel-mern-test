import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const ListProductPage = React.lazy(() => import('./ListProductPage'));
const AddProductPage = React.lazy(() => import('./AddProductPage'));
const EditProductPage = React.lazy(() => import('./EditProductPage'));
const ViewProductPage = React.lazy(() => import('./ViewProductPage'));

const ProductRoutes = () => {
  return (
    <Routes>
      <Route index exact path="/list" element={<ListProductPage />} />
      <Route index exact path="/add" element={<AddProductPage />} />
      <Route
        index
        exact
        path="/edit/:product_id"
        element={<EditProductPage />}
      />
      <Route
        index
        exact
        path="/view/:product_id"
        element={<ViewProductPage />}
      />
      <Route path="*" element={<Navigate replace to="/404" />} />
    </Routes>
  );
};

export default ProductRoutes;
