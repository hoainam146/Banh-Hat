import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const OrderPage = lazy(() => import('../pages/order/page'));
const DiscountCodesPage = lazy(() => import('../pages/discount-codes/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/order',
    element: <OrderPage />,
  },
  {
    path: '/discount-codes',
    element: <DiscountCodesPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
