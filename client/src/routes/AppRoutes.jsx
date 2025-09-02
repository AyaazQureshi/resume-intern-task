// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Home 
import Home from "../pages/Home.jsx";

// Auth
import Login from "../pages/auth/Login.jsx";
import SignUp from "../pages/auth/Signup.jsx";

// Main Template Page
import TemplatePage from "../pages/TemplatePage.jsx";

// Resume Templates
import Temp10 from "../components/ai-resume-templates/Temp10.jsx";

// Not Found
import NotFound from "../pages/NotFound.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/templatepage" element={<TemplatePage />} />
      <Route path="/temp10" element={<Temp10 />} />

      {/* Login and Signup */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
