import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import api from "../../lib";
import { useQuery } from "@tanstack/react-query";
import { Table } from "antd";

const courses = [
  "React JS",
  "Next JS",
  "Node JS",
  "Python",
  "Django",
  "Java",
  "Full Stack Development",
];

export default function TableClinet() {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (phone) => {
        return <span className="text-red-400">{phone}</span>
      },
    },
  ];

  const [data1, setData] = useState([]);

  const { isPending, error, data } = useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      const response = await api.get("/students/get");
      return response.data;
    },
  });

  if (isPending) {
    return <h2>page is loading</h2>;
  }
  if (error) {
    return <h2>something went wrong</h2>;
  }

  return (
    <section>
      <div className="bg-white p-4 border border-blue-100 rounded-xl flex gap-2">
        <input
          placeholder="search students by name..."
          className="outline-0 border border-blue-100 w-full rounded p-2 flex-4"
        />
        <select className="outline-0 border border-blue-100 w-full rounded p-2 flex-1">
          <option value="">Select Course</option>

          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 bg-white border border-blue-100 rounded-xl overflow-hidden p-4">
        {/* <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Department</th>
              <th className="p-3">Year</th>
            </tr>
          </thead>

          <tbody>
            {data.map((student) => (
              <tr key={student.id} className="border-t border-gray-100">
                <td className="p-3">{student.id}</td>
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{student.phone}</td>
                <td className="p-3">{student.department}</td>
                <td className="p-3">{student.year}</td>
              </tr>
            ))}
          </tbody>
        </table> */}
        <Table dataSource={data} columns={columns} />;
      </div>
    </section>
  );
}
