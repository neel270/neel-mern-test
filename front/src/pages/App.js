import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import React, { Suspense } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { PersistGate } from 'redux-persist/integration/react';

import { NoInternetPage } from 'common/components';
import Loader from 'common/components/Loader';
import { UserActivityProvider } from 'context/UserActivityContext';
import { setAuthToken } from 'libs/HttpClient';
import PagesRoutes from 'routes';
import { persistor, store } from 'store';

import 'react-toastify/dist/ReactToastify.css';
import 'assets/scss/style.scss';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      // retryOnMount:
      // retry: false
    },
  },
});

function App() {
  // Checking if navigator is online or not
  if (!navigator.onLine) {
    return <NoInternetPage />;
  }

  // Checking if browser is offline or not
  window.onoffline = () => {
    return <NoInternetPage />;
  };

  // Checking if browser is online or not
  window.ononline = () => {
    window.location.reload(true);
  };

  /**
   * This function will call and page load, and will check, if user is registered or not, and setting authentication token
   */
  const handleOnBeforeLift = () => {
    if (
      store.getState().user.accessToken !== undefined &&
      store.getState().user.accessToken !== null
    ) {
      setAuthToken(store.getState().user.accessToken);
    }
  };

  return (
    <Suspense fallback={<Loader />}>
      <Provider store={store}>
        <PersistGate
          loading={null}
          persistor={persistor}
          onBeforeLift={handleOnBeforeLift}
        >
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <UserActivityProvider>
                <PagesRoutes />
              </UserActivityProvider>
            </BrowserRouter>
            <ToastContainer />
          </QueryClientProvider>
        </PersistGate>
      </Provider>
    </Suspense>
  );
}
export default App;
