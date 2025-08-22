import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
const ListAdminPage = React.lazy(() => import('./ListAdminPage'));
const AddAdminPage = React.lazy(() => import('./AddAdminPage'));
const EditAdminPage = React.lazy(() => import('./EditAdminPage'));
const ViewAdminPage = React.lazy(() => import('./ViewAdminPage'));
const AdminRoutes = () => {
  return (
    <Routes>
      <Route index exact path="/list" element={<ListAdminPage />} />
      <Route index exact path="/user/add" element={<AddAdminPage />} />
      <Route
        index
        exact
        path="/user/edit/:user_id"
        element={<EditAdminPage />}
      />
      <Route
        index
        exact
        path="/user/view/:user_id"
        element={<ViewAdminPage />}
      />
      <Route path="*" element={<Navigate replace to="/404" />} />
    </Routes>
  );
};
export default AdminRoutes;
