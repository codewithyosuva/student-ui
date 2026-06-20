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
  const [search, setSearch] = useState("");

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
        return <span className="text-red-400">{phone}</span>;
      },
    },
  ];

  const {  error, data, isLoading } = useQuery({
    queryKey: ["students", search],
    queryFn: async () => {
      const response = await api.get("/students/get", {
        params: {
          search,
        },
      });
      return response.data;
    },
  });
  if (error) {
    return <h2>something went wrong</h2>;
  }

  return (
    <section>
      <div className="bg-white p-4 border border-blue-100 rounded-xl flex gap-2">
        <input
          placeholder="search students by name..."
          className="outline-0 border border-blue-100 w-full rounded p-2 flex-4"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value.trim().toLocaleLowerCase());
          }}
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
        <Table dataSource={data} columns={columns} loading={isLoading} />
      </div>
    </section>
  );
}
