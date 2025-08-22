import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css

import { React, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import { PageNotFound } from 'common/components';
import { EditProfilePage, ChangePasswordPage } from 'pages/Accounts/';
import {
  ForgetPasswordPage,
  LoginPage,
  OtpVerificationPage,
  ResetPasswordPage,
  SetPasswordPage,
} from 'pages/Auth';
import { LoginShimmer } from 'pages/Auth/Login/LoginShimmer';
import { DashboardPage } from 'pages/Dashboard/DashboardPage';
import AdminRoutes from 'pages/Masters/Admin/AdminRoutes';
import ProductRoutes from 'pages/Masters/Product/ProductRoutes';

import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';

const PagesRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route
          exact
          path="/"
          element={
            <Suspense fallback={<LoginShimmer />}>
              <LoginPage />
            </Suspense>
          }
        />
        <Route
          exact
          path="/login"
          element={
            <Suspense fallback={<LoginShimmer />}>
              <LoginPage />
            </Suspense>
          }
        />
        <Route exact path="/forget-password" element={<ForgetPasswordPage />} />
        <Route
          exact
          path="/otp-verification"
          element={<OtpVerificationPage />}
        />
        <Route exact path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          exact
          path="/set-password/:user_id"
          element={<SetPasswordPage />}
        />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route exact path="/dashboard" element={<DashboardPage />} />
        <Route exact path="/edit-profile" element={<EditProfilePage />} />
        <Route exact path="/change-password" element={<ChangePasswordPage />} />

        {/* Admin Master Page Routes */}
        <Route path="admin/*" element={<AdminRoutes />} />

        {/* Product Master Page Routes */}
        <Route path="products/*" element={<ProductRoutes />} />
      </Route>

      <Route>
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

export default PagesRoutes;
