import React from "react";
import { Outlet } from "react-router-dom";

function Main(props) {
  return (
    <div>
      <Outlet />
    </div>
  );
}

export default Main;
