import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Navigate, Outlet, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import Loader from 'common/components/Loader';
import { PrivateLayout } from 'common/layouts';
import { adminUrlPermission } from 'helpers';
import { loggedUser } from 'store/features/authSlice';
import { loader } from 'store/features/loaderSlice';

const PrivateRoute = () => {
  // Calling selector hook from redux, to get data from stores, like loader, login info
  const checkLoading = useSelector(loader);
  const checkLoggedInUser = useSelector(loggedUser);
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Checking if user is registered user or not
   */

  useEffect(() => {
    if (window.localStorage.isShowingError) {
      toast.error(window.localStorage.isShowingError);
      window.localStorage.removeItem('isShowingError');
    }
    adminUrlPermission(location, checkLoggedInUser, navigate);
  });
  /**
   * Checking if user is registered user or not
   */
  const isAdminLoggedIn = checkLoggedInUser.isAdminLoggedIn;
  return isAdminLoggedIn ? (
    <PrivateLayout>
      {checkLoading ? <Loader /> : ''}
      <Outlet />
    </PrivateLayout>
  ) : (
    <Navigate
      to={{
        pathname: '/login',
        state: { from: location },
      }}
    />
  );
};

export default PrivateRoute;
