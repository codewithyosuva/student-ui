import { Modal } from "antd";
import { Button, Table } from "antd";
import { useState } from "react";
import { PiPen, PiPlus, PiTrash } from "react-icons/pi";
import UserForm from "./UserForm";
import { useQuery } from "@tanstack/react-query";
import api from "../../lib";

export default function Users() {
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
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        return (
          <>
            {status ? (
              <span className="text-green-500 p-2 px-4 rounded-2xl">
                Active
              </span>
            ) : (
              <span className="text-red-500 p-2 px-4 rounded-2xl">
                In Active
              </span>
            )}
          </>
        );
      },
    },
    {
      title: "Action",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        return (
          <>
            <Button icon={<PiTrash />} htmlType="button" danger />
            <Button icon={<PiPen />} htmlType="button" className="ml-2" />
          </>
        );
      },
    },
  ];

  const [modalOpen, setModelOpen] = useState(false);

  const { data, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await api.get("/users/get-all");
      return response.data;
    },
  });

  return (
    <div className="p-4 ">
      <Button
        htmlType="button"
        type="primary"
        icon={<PiPlus />}
        className="mb-2"
        onClick={() => setModelOpen(true)}
      >
        Add User
      </Button>

      <Table columns={columns} dataSource={data} loading={isLoading} />

      <Modal
        open={modalOpen}
        onCancel={() => setModelOpen(false)}
        footer={false}
      >
        <UserForm />
      </Modal>
    </div>
  );
}
