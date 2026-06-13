import React from "react";
import Footer from "./Footer";
import { Link, Outlet } from "react-router-dom";
import Header from "./Header";
import MainBody from "./MainBody";
import Heading from "./Heading";

export default function SideBar() {
  return (
    <main className="bg-blue-50 h-screen grid grid-cols-12">
      <section className="border-r bg-white border-blue-200 h-full col-span-2">
        <Header />
        <MainBody />
      </section>
      <section className="col-span-10">
        <Heading />
        <Outlet />
      </section>
    </main>
  );
}
