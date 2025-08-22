import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

import Loader from 'common/components/Loader';
import { PublicLayout } from 'common/layouts';
import { loggedUser } from 'store/features/authSlice';
import { loader } from 'store/features/loaderSlice';

const PublicRoute = () => {
  // Calling selector hook from redux, to get data from stores, like loader, login info
  const checkLoading = useSelector(loader);
  const checkLoggedInUser = useSelector(loggedUser);

  /**
   * Checking if user is registered user or not
   */
  const isAdminLoggedIn = checkLoggedInUser.isAdminLoggedIn;

  return !isAdminLoggedIn ? (
    <PublicLayout>
      {checkLoading ? <Loader /> : ''}
      <Outlet />
    </PublicLayout>
  ) : (
    <Navigate
      to={{
        pathname: '/dashboard',
      }}
      replace
    />
  );
};

export default PublicRoute;
