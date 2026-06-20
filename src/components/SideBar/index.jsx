import React from "react";
import Footer from "./Footer";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import MainBody from "./MainBody";
import Heading from "./Heading";
import { useQuery } from "@tanstack/react-query";
import api from "../../lib";

export default function SideBar() {
  const navigate = useNavigate();

  const { data, isError } = useQuery({
    queryKey: ["getUser"],
    queryFn: async () => {
      const response = await api.get("/users/get");
      return response.data;
    },
  });

  if (isError) {
    navigate("/login");
  }

  console.log(data);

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
