import React from "react";
import { Button, Checkbox, Form, Input } from "antd";
import FormItem from "antd/es/form/FormItem";
import { useMutation } from "@tanstack/react-query";
import api from "../../lib";
import { useNavigate } from "react-router-dom";
import { message } from "antd";

const Login = () => {
  const navigate = useNavigate();
  const mutate = useMutation({
    mutationFn: async (valuse) => {
      return await api.post("/users/login", valuse);
    },
  });

  const handleOnFinish = async (valuse) => {
    mutate.mutate(valuse, {
      onSuccess: async (response) => {
        console.log(response.data.email);
        localStorage.setItem("token", response.data.email);
        navigate("/dashboard");
      },
      onError: () => {
        message.error("something went wrong !!!");
      },
    });
  };

  return (
    <section className="flex justify-center items-center h-screen ">
      <div className="min-w-3xl">
        <Form layout="vertical" onFinish={handleOnFinish}>
          <FormItem
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input />
          </FormItem>

          <FormItem
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </FormItem>

          <FormItem label={null}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </FormItem>
        </Form>
      </div>
    </section>
  );
};
export default Login;
