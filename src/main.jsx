import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Rooms from "./pages/Rooms";
import Bookings from "./pages/Bookings";

const isLoggedIn = () => {
  return localStorage.getItem("user") !== null;
};

const PrivateRoute = ({ children }) => {
  return isLoggedIn() ? children : <Navigate to="/" />;
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />
      <Route path="/rooms" element={
        <PrivateRoute>
          <Rooms />
        </PrivateRoute>
      } />
      <Route path="/bookings" element={<Bookings />} />
    </Routes>
  </BrowserRouter>
);
