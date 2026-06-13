import React from "react";
import { PiStudent } from "react-icons/pi";

export default function Header() {
  return (
    <header className="border-b border-blue-100 p-4">
      <div className="flex gap-2 items-center">
        <div className="h-10 w-10 bg-blue-500 text-2xl text-white flex justify-center items-center rounded-xl">
          <PiStudent />
        </div>
        <h1 className="">Students MS</h1>
      </div>
    </header>
  );
}
