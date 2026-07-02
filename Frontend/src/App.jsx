
import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart"
import Address from "./pages/Address"
import Checkout from "./pages/Checkout"
import MyOrders from "./pages/MyOrders"

import Dashboard from "./admin/Dashboard"
import Products from "./admin/Products"
import Orders from "./admin/Orders"
import AdminLogin from './admin/AdminLogin';
import UserLayout from './pages/UserLayout';
import AdminLayout from './admin/AdminLayout';
import AddProduct from './admin/AddProduct';
import EditProduct from './admin/EditProduct';
import UserProducts from './pages/UserProducts';

import UserProtectedRoutes from './protectRoute/UserProtectedRoutes';
import AdminProtectedRoutes from './protectRoute/AdminProtectedRoutes';

function App() {

  return (
    
    <BrowserRouter>
    <Routes>

      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
  
        <Route element={<UserLayout/>}>

      <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<UserProducts/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={ <UserProtectedRoutes><Cart/></UserProtectedRoutes>}/>
         <Route path="/address" element={<UserProtectedRoutes><Address/></UserProtectedRoutes> }/>
        <Route path="/checkout" element={<UserProtectedRoutes><Checkout/></UserProtectedRoutes> }/>
        <Route path="/orders" element={<UserProtectedRoutes> <MyOrders/></UserProtectedRoutes> }/>
         
        </Route>
       
        <Route path='/admin/login' element={<AdminLogin/>}/> 
           
        
        
        <Route element={<AdminLayout/>}>
        <Route path="/admin/dashboard" element={
         <AdminProtectedRoutes><Dashboard/></AdminProtectedRoutes> }/>
        <Route path="/admin/products" element={  <AdminProtectedRoutes><Products /></AdminProtectedRoutes>}/>
        <Route path="/admin/products/add" element={  <AdminProtectedRoutes><AddProduct/></AdminProtectedRoutes>}/>
        <Route path="/admin/products/edit/:id" element={  <AdminProtectedRoutes><EditProduct/></AdminProtectedRoutes>}/>
        <Route path="/admin/orders" element={  <AdminProtectedRoutes><Orders /></AdminProtectedRoutes>}/>

        </Route>
    </Routes>
    </BrowserRouter>
     
  
  );
}

export default App
