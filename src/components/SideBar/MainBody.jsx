import React from "react";
import { PiSquaresFourLight, PiStudent, PiUsers } from "react-icons/pi";
import { Link } from "react-router-dom";

const menu = [
  {
    label: "Dashboard",
    url: "/dashboard",
    icon: <PiSquaresFourLight />,
  },
  {
    label: "Students",
    url: "/dashboard/students",
    icon: <PiStudent />,
  },
  {
    label: "Teachers",
    url: "/dashboard/teachers",
    icon: <PiUsers />,
  },
   {
    label: "Users",
    url: "/dashboard/users",
    icon: <PiUsers />,
  },
];

export default function MainBody() {
  return (
    <div className="flex gap-2 flex-col p-4">
      {menu.map((d) => {
        return (
          <Link key={d.url} to={d.url} className="flex items-center gap-2 hover:text-blue-700">
            {d.icon}
            {d.label}
          </Link>
        );
      })}
    </div>
  );
}
