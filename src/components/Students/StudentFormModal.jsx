import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useState } from "react";
import api from "../../lib";
import { PiSpinner } from "react-icons/pi";
import { Button, Form } from "antd";
import FormItem from "antd/es/form/FormItem";
import { Input } from "antd";

const departments = ["CSE", "IT", "MECH", "ECE", "CIVIl"];

const years = [1, 2, 3, 4, 5];

export default function StudentFormModal({ onClose }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "",
  });

  // const createStudent = async () => {
  //   const response = await axios.post(
  //     "http://localhost:3000/students/create",
  //     formData,
  //   );
  //   console.log(response);
  // };

  const mutate = useMutation({
    mutationFn: async () => {
      return await api.post("/students/create", formData);
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = (values) => {
    console.log(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-2xl rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Add Student</h2>

          <button onClick={onClose} className="text-gray-500 text-2xl">
            ×
          </button>
        </div>

        <section className="max-w-2xl mx-auto">
          <div className="bg-white p-6 rounded-xl border border-blue-100">
            <h2 className="text-xl font-semibold mb-6">Add Student</h2>

            {/* <form className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Student Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Phone Number</label>
                <input
                  type="tel"
                  onChange={handleChange}
                  name="phone"
                  placeholder="Enter phone number"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Department</label>
                <select
                  name="department"
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
                >
                  <option value="">Select Department</option>

                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1 font-medium">Year</label>
                <select
                  name="year"
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
                >
                  <option value="">Select Year</option>

                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {mutate.isError && (
                <span className="text-red-400">Something went wrong</span>
              )}

              <button
                type="button"
                className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700 transition flex justify-center items-center"
                onClick={() =>
                  mutate.mutate(formData, {
                    onSuccess: async () => {
                      await queryClient.invalidateQueries({
                        queryKey: ["students"],
                      });
                    },
                    onError: () => {},
                  })
                }
                disabled={mutate.isPending}
              >
                Add Student {mutate.isPending && <PiSpinner />}
              </button>
            </form> */}

            <Form layout="vertical" onFinish={handleFormSubmit}>
              <FormItem
                name={"name"}
                label="Student Name"
                rules={[
                  { required: true, message: "Plaese Enter Student Name" },
                ]}
              >
                <Input placeholder="Enter Student Name " />
              </FormItem>

              <FormItem
                label="Student Email"
                name={"email"}
                rules={[
                  { required: true, message: "Plaese Enter Student Email" },
                ]}
              >
                <Input placeholder="Enter Student Email " />
              </FormItem>

              <FormItem label="Student Phone">
                <Input placeholder="Enter Student Phone " />
              </FormItem>

              <Button className="w-full!" type="primary" htmlType="submit">
                Submit{" "}
              </Button>
            </Form>
          </div>
        </section>
      </div>
    </div>
  );
}
