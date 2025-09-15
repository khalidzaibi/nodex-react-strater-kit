import React from 'react';
import { List, Avatar, Button, Card } from 'antd';

type Follower = {
  id: number;
  name: string;
  profession: string;
  avatar: string;
};

const followersData: Follower[] = [
  { id: 1, name: 'John Doe', profession: 'Software Engineer', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Jane Smith', profession: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Michael Johnson', profession: 'Product Manager', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Emily Davis', profession: 'Frontend Developer', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 5, name: 'Alice Brown', profession: 'Backend Developer', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 6, name: 'David Wilson', profession: 'QA Engineer', avatar: 'https://i.pravatar.cc/150?img=6' },
];

export default function Followers() {
  return (
    <Card title="Followers" bordered={false} style={{ height: '100vh', overflow: 'hidden' }}>
      <List
        itemLayout="horizontal"
        dataSource={followersData}
        style={{ height: '100%', overflowY: 'auto', paddingRight: 4 }}
        renderItem={item => (
          <List.Item
            style={{
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            actions={[
              <Button type="primary" size="small" key={`detail-${item.id}`}>
                Follow back
              </Button>,
            ]}
          >
            <List.Item.Meta
              avatar={<Avatar src={item.avatar} size={32} />}
              title={<span style={{ fontSize: 13, fontWeight: 500 }}>{item.name}</span>}
              description={<span style={{ fontSize: 11, color: '#555' }}>{item.profession}</span>}
            />
          </List.Item>
        )}
      />
    </Card>
  );
}
