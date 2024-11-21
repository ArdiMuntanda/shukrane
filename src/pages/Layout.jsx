import React from "react";
import { Outlet, } from "react-router-dom";
import Header from "../components/Header";


const Layout = () => {
  return (
    <div className=" grid items-start md:gap-12 ">
      <Header />
      <main className="px-4 py-8 md:px-24 md:py-16 mx-auto max-w-[1640px]">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
