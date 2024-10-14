import React from "react";
import Layout from "./Components/Layout/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import HomePage from "./pages/EngineerHome"; 
import RecruiterHome from "./pages/RecruiterHome"; 
import EngineerHome from "./pages/EngineerHome"; 
import ProfileDetail from "./Components/ProfileDetail"; 
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/recruiter-home" element={<RecruiterHome />} />
        <Route path="/engineer-home" element={<EngineerHome />} /> 
        <Route path="/profile/:id" element={<ProfileDetail />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
      <Toaster />
    </Layout>
  );
};

export default App;
