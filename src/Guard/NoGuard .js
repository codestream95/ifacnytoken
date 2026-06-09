import React, { useEffect } from "react";
import { Route, Navigate,Outlet } from "react-router-dom";


const NoGuard = () => {
   
  var isAuthenticated = false //false;
  return !isAuthenticated ? <Outlet /> : <Navigate to="/auth/dashboard" />;

};

export default NoGuard;