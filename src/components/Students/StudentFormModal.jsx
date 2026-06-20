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
