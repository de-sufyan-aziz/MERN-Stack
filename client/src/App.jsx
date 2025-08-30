import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import './style/app.scss'

const Cart = lazy(() => import("./pages/Cart.jsx"));
const Shipping = lazy(() => import("./pages/Shipping.jsx"));
const Search = lazy(() => import("./pages/Search.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Orders = lazy(() => import("./pages/Orders.jsx"));
const OrderDetails = lazy(() => import("./pages/OrderDetails.jsx"));


// Admin
const Dashboard = lazy(() => import("./pages/admin/dashboard.jsx"));
const Products = lazy(() => import("./pages/admin/products.jsx"));
const Customers = lazy(() => import("./pages/admin/customers.jsx"));
const Transaction = lazy(() => import("./pages/admin/transaction.jsx"));
const Barcharts = lazy(() => import("./pages/admin/charts/barcharts.jsx"));
const Piecharts = lazy(() => import("./pages/admin/charts/piecharts.jsx"));
const Linecharts = lazy(() => import("./pages/admin/charts/linecharts.jsx"));
const Coupon = lazy(() => import("./pages/admin/apps/coupon.jsx"));
const Stopwatch = lazy(() => import("./pages/admin/apps/stopwatch"));
const Toss = lazy(() => import("./pages/admin/apps/toss"));
const NewProduct = lazy(() => import("./pages/admin/management/newproduct.jsx"));
const ProductManagement = lazy(
  () => import("./pages/admin/management/productmanagement.jsx")
);
const TransactionManagement = lazy(
  () => import("./pages/admin/management/transactionmanagement.jsx")
);


// Component/Pages
const Loader = lazy(() => import('./components/Loader.jsx'))
const Header = lazy(() => import('./components/Header.jsx'))
const Home = lazy(() => import('./pages/Home.jsx'))

const App = () => {
  return (
    <Router>
      <Header />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/search' element={<Search />} />
          <Route path='/cart' element={<Cart />} />


          {/* Not Logged in Route */}
          <Route path='/login' element={<Login />} />

          {/* Logged In User Route */}
          <Route>
            <Route path='/shipping' element={<Shipping />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/order/:id' element={<OrderDetails />} />
          </Route>

          {/* {Admin Route} */}

          {/* <Route
            element={
              <ProtectedRoute isAuthenticated={true} adminRoute={true} isAdmin={true} />
            }
          > */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/product" element={<Products />} />
          <Route path="/admin/customer" element={<Customers />} />
          <Route path="/admin/transaction" element={<Transaction />} />
          {/* Charts */}
          <Route path="/admin/chart/bar" element={<Barcharts />} />
          <Route path="/admin/chart/pie" element={<Piecharts />} />
          <Route path="/admin/chart/line" element={<Linecharts />} />
          {/* Apps */}
          <Route path="/admin/app/coupon" element={<Coupon />} />
          <Route path="/admin/app/stopwatch" element={<Stopwatch />} />
          <Route path="/admin/app/toss" element={<Toss />} />

          {/* Management */}
          <Route path="/admin/product/new" element={<NewProduct />} />

          <Route path="/admin/product/:id" element={<ProductManagement />} />

          <Route path="/admin/transaction/:id" element={<TransactionManagement />} />
          {/* </Route> */}

        </Routes>
      </Suspense>
    </Router>
  )
}

export default App
