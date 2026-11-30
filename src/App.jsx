import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  redirect,
} from 'react-router-dom';
import { Header } from './components/Header';
import { CoffeeShop } from './pages/CoffeeShop';
import { Favorites } from './pages/Favorites';
import { Login } from './pages/Login';
import { Checkout } from './pages/Checkout';
import { useAuthStore } from './store/auth';

const checkoutLoader = () => {
  const { isAuth } = useAuthStore.getState();
  if (!isAuth) {
    return redirect('/login');
  }
  return null;
};

const Layout = () => (
  <>
    <Header />
    <Outlet />
  </>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <CoffeeShop /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'login', element: <Login /> },
      { path: 'checkout', element: <Checkout />, loader: checkoutLoader },
    ],
  },
]);

export const App = () => <RouterProvider router={router} />;
