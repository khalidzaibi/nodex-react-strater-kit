import { useEffect, useState } from 'react';
import { Badge, List, Spin, Button, Popover, Typography, Divider } from 'antd';
import { BellOutlined } from '@ant-design/icons';
import api from '../api/client';

const { Text } = Typography;

type Notification = { id: number; title: string; time: string };

export default function Notifications() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: 'New user registered', time: '2m ago' },
    { id: 2, title: 'Server restarted', time: '10m ago' },
    { id: 3, title: 'Password changed', time: '1h ago' },
    { id: 4, title: 'Invoice paid', time: '2h ago' },
    { id: 5, title: 'System update available', time: '5h ago' },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Example: fetch from API
    // const fetchNotifications = async () => {
    //   try {
    //     setLoading(true);
    //     const res = await api.get<Notification[]>('/notifications');
    //     setNotifications(res.data);
    //   } catch (err) {
    //     console.error('Failed to load notifications', err);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // void fetchNotifications();
  }, []);

  const handleMarkAllRead = () => {
    setNotifications([]);
    setOpen(false);
  };

  const content = (
    <div style={{ width: 320 }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
        }}
      >
        <Text strong>Notifications</Text>
        {notifications.length > 0 && (
          <Button type="link" size="small" onClick={handleMarkAllRead}>
            Mark all as read
          </Button>
        )}
      </div>
      <Divider style={{ margin: '8px 0' }} />

      {/* Scrollable List */}
      <div style={{ maxHeight: 300, overflowY: 'auto', paddingRight: 4 }}>
        {loading ? (
          <Spin style={{ width: '100%', padding: 16 }} />
        ) : notifications.length > 0 ? (
          <List
            itemLayout="horizontal"
            dataSource={notifications}
            renderItem={(item) => (
              <List.Item style={{ padding: '8px 0' }}>
                <List.Item.Meta
                  title={<Text strong>{item.title}</Text>}
                  description={<Text type="secondary">{item.time}</Text>}
                />
              </List.Item>
            )}
          />
        ) : (
          <div style={{ textAlign: 'center', padding: 16 }}>
            <Text type="secondary">No notifications</Text>
          </div>
        )}
      </div>

      <Divider style={{ margin: '8px 0' }} />

      {/* Footer */}
      <div style={{ textAlign: 'center' }}>
        <Button type="link" size="small" onClick={() => console.log('View all')}>
          View all notifications
        </Button>
      </div>
    </div>
  );

  return (
    <Popover
      content={content}
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
      overlayStyle={{ padding: 0 }}
    >
      <Badge count={notifications.length} overflowCount={9}>
        <BellOutlined style={{ fontSize: 22, cursor: 'pointer' }} />
      </Badge>
    </Popover>
  );
}
