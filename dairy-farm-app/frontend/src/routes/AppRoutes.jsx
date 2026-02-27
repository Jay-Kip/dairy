import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import LivestockList from "../pages/LivestockList";
import LivestockProfile from "../pages/LivestockProfile";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/livestock" element={<LivestockList />} />
      <Route path="/livestock/:id" element={<LivestockProfile />} />
    </Routes>
  );
}
