import React from "react";
import { AuthContext } from "./AuthContext";
import { Outlet } from "react-router-dom";
import { useState } from "react";

const AuthContextLayout = () => {
  const [data, setData] = useState(
    JSON.parse(window.localStorage.getItem("user"))
  );

  const contextValue = {
    value: data,
    setValue: setData
  }
  return (
    <AuthContext value={contextValue}>
      <Outlet />
    </AuthContext>
  );
};

export default AuthContextLayout;
