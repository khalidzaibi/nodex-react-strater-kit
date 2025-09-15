import { useEffect, useState } from 'react';
import { Table, Typography, Dropdown, Button, Popconfirm, message } from 'antd';
import { MoreOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import api from '../../api/client';

type User = {
  _id: string;
  email: string;
  name?: string;
  role: string;
  createdAt?: string;
};

export default function Users() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<User[]>([]);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const res = await api.get<User[]>('/users');
        setData(res.data);
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, []);

  const handleEdit = (record: User) => {
    message.info(`Edit user: ${record.name || record.email}`);
    // TODO: navigate to edit form or open modal
  };

  const handleDelete = async (id: string) => {
    try {
      setLoading(true);
      await api.delete(`/users/${id}`);
      setData((prev) => prev.filter((user) => user._id !== id));
      message.success('User deleted');
    } catch (err) {
      message.error('Failed to delete user');
    } finally {
      setLoading(false);
    }
  };

  const columns: ColumnsType<User> = [
    { title: 'Name', dataIndex: 'name', ellipsis: true },
    { title: 'Email', dataIndex: 'email', ellipsis: true },
    { title: 'Role', dataIndex: 'role' },
    { title: 'Created', dataIndex: 'createdAt' },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right',
      render: (_: any, record : User) => {
        const items: MenuProps['items'] = [
          {
            key: 'edit',
            icon: <EditOutlined />,
            label: 'Edit',
            onClick: () => handleEdit(record),
          },
          {
            key: 'delete',
            danger: true,
            icon: <DeleteOutlined />,
            label: (
              <Popconfirm
                title="Are you sure to delete this user?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => handleDelete(record._id)}
              >
                <span onClick={(e: React.MouseEvent) => e.stopPropagation()}>Delete</span>
              
              </Popconfirm>
            ),
          },
        ];

        return (
          <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
            <Button type="text" icon={<MoreOutlined />} />
          </Dropdown>
        );
      },
    },
  ];

  return (
    <div>
      <Typography.Title level={4}>Users</Typography.Title>
      <Table<User>
        rowKey="_id"
        loading={loading}
        dataSource={data}
        columns={columns}
        pagination={{ pageSize: 5 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
}
