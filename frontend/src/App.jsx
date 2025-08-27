
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import { Toaster } from "react-hot-toast"

// seyfeler
import Home from './pages/Home'
import About from './pages/About'
import Cart from './pages/cart'
import Contact from './pages/Contact'


import Login from './pages/Login'
import ForgetPassword from './pages/ForgetPassword'
import ResetPassword from './pages/ResetPassword'
import Register from './pages/Register'
import ProductDetails from './pages/ProductDetails'
import PrivateRoute from './components/PrivateRoute'
import GuestRoute from './components/GuestRoute'
import ProductForm from './components/admin/ProductForm'
import ProductEdit from './components/admin/ProductEdit'
import AdminDashboard from './pages/admin/AdminDashboard';

import UnauthorizedPages from './pages/admin/UnauthorizedPages'
import Footer from './components/Footer'
import Portfolio from './pages/Portfolio'
import Profile from './components/ui/Profile'




function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Toaster />
        <Routes>
          <Route path='/' element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>

          } />

<Route path="/about" element={<About/>} />          
<Route path="/contact" element={<Contact/>} /> 
<Route path="/portfolio" element={<Portfolio/>} />
<Route path="/profile" element={<Profile/>} />
<Route path="/cart" element={<Cart />} />






          <Route path='/login' element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          } />

          <Route path='/register' element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          } />

          <Route path='/forgot-password' element={<ForgetPassword />} />
 <Route path="/password/reset/:token" element={<ResetPassword />} />

          <Route path='/mehsullar/:id' element={
            <PrivateRoute>
              <ProductDetails />
            </PrivateRoute>
          } />



         <Route
  path="/admin/dashboard/*"
  element={
    <PrivateRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </PrivateRoute>
  }
/>




          <Route path='/admin/dashboard/new' element={
            <PrivateRoute allowedRoles={["admin"]}>
              <ProductForm />
            </PrivateRoute>


          } />

          <Route path='/admin/dashboard/edit/:id' element={
            <PrivateRoute allowedRoles={["admin"]}>
              <ProductEdit />
            </PrivateRoute>


          } />

          <Route path='/unathorized' element={<UnauthorizedPages />} />

        </Routes>

          <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App


