import React from "react";
import Layout from "./Components/Layout/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import RecruiterHome from "./Components/Recruiter/RecruiterHome"; 
import EngineerHome from "./Components/Engineer/EngineerHome"; 
import ProfileDetail from "./Components/Engineer/ProfileDetail"; 
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Layout>
      <Routes>
        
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
