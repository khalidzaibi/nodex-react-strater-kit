import { Card, Descriptions, Form, Input, Button, message } from 'antd';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchUser } from '../../store/slices/auth/authThunks';
const currentUser = JSON.parse(localStorage.getItem('user') || '{}');


export default function Profile() {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const onFinish = async (values: any) => {
    await dispatch(fetchUser({
      name: values.name,
      newPassword: values.newPassword || undefined
    })).unwrap();
    message.success('Profile updated');
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Card title="My Profile">
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Email">{currentUser?.email}</Descriptions.Item>
          <Descriptions.Item label="Role">{currentUser?.role}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="Update Profile">
        <Form layout="vertical" form={form} onFinish={onFinish} initialValues={{ name: currentUser?.name }}>
          <Form.Item label="Name" name="name">
            <Input placeholder="Your name" />
          </Form.Item>
          <Form.Item label="New Password" name="newPassword">
            <Input.Password placeholder="Change password (optional)" />
          </Form.Item>
          <Button type="primary" htmlType="submit">Save</Button>
        </Form>
      </Card>
    </div>
  );
}
