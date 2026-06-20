import { Button, Input } from "antd";
import { Form } from "antd";
import FormItem from "antd/es/form/FormItem";
import api from "../../lib";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";

export default function UserForm() {
  const { Password } = Input;

  const queryClient = useQueryClient();
  const mutate = useMutation({
    mutationFn: async (valuse) => {
      return await api.post("/users/create", valuse);
    },
  });

  const handleOnFinish = (valuse) => {
    mutate.mutate(valuse, {
      onSuccess: async () => {
        message.success("created");
        return await queryClient.invalidateQueries({ queryKey: ["users"] });
      },
      onError: () => {
        message.error("something went wrong !!!");
      },
    });
  };

  return (
    <Form layout="vertical" onFinish={handleOnFinish}>
      <FormItem
        label={"user name"}
        name={"name"}
        rules={[{ required: true, message: "Please enter the name" }]}
      >
        <Input placeholder="enter your name" />
      </FormItem>
      <FormItem
        label={"user email"}
        name={"email"}
        rules={[{ required: true }]}
      >
        <Input placeholder="enter your email" />
      </FormItem>
      <FormItem
        label={"user phone"}
        name={"phone"}
        rules={[{ required: true }]}
      >
        <Input placeholder="enter your phone" />
      </FormItem>

      <FormItem
        label={"password"}
        name={"password"}
        rules={[{ required: true }]}
      >
        <Password />
      </FormItem>

      <Button
        htmlType="submit"
        type="primary"
        className="w-full!"
        disabled={mutate.isPending}
        loading={mutate.isPending}
      >
        Submit
      </Button>
    </Form>
  );
}
