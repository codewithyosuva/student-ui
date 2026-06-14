import React, { useState } from "react";
import TableClinet from "./TableClinet";
import StudentFormModal from "./StudentFormModal";
import axios from "axios";
import { useEffect } from "react";

export default function Students() {
  const [isOpen, setIsOpen] = useState(false);



  return (
    <section className="p-4">
      {/* headings */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl pl-2">Students</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Student
        </button>
      </div>
      {/* Body content */}
      <div className="mt-4">
        <TableClinet />
      </div>

      {isOpen && <StudentFormModal onClose={() => setIsOpen(false)} />}
    </section>
  );
}
