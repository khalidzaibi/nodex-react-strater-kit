import React, { useState } from 'react';
import { Card, Avatar, Button, Row, Col, Typography, Space } from 'antd';
import { LikeOutlined, CommentOutlined } from '@ant-design/icons';

const { Text } = Typography;

// Example feed data
const data = [
  {
    id: 1,
    author: { name: 'John Doe', profession: 'Software Engineer', avatar: 'https://i.pravatar.cc/150?img=1' },
    contactInfo: {
      name: 'Mariusz - AAG IT Support',
      account: 'Stoneswood Retirement Home',
      phone: '+441143497898',
      email: 'mariusz.kwiatkowski@aag-it.com',
      owner: 'Shannon Woodford',
    },
    content: '<p>John created this contact record in the system.</p>',
    timestamp: '16 February 2023 at 13:25',
  },
  {
    id: 2,
    author: { name: 'Jane Smith', profession: 'Product Manager', avatar: 'https://i.pravatar.cc/150?img=2' },
    contactInfo: {
      name: 'Alex Brown',
      account: 'Global Tech',
      phone: '+971501234567',
      email: 'alex.brown@globaltech.com',
      owner: 'Jane Smith',
    },
    content: '<p>Jane updated the account details for Alex Brown.</p>',
    timestamp: '20 March 2023 at 10:12',
  },
  {
    id: 3,
    author: { name: 'Bob Johnson', profession: 'Marketing Manager', avatar: 'https://i.pravatar.cc/150?img=3' },
    contactInfo: {
      name: 'Sara Lee',
      account: 'Innovate Solutions',
      phone: '+971502345678',
      email: 'sara.lee@innovatesol.com',
      owner: 'Bob Johnson',
    },
    content: '<p>Bob added a new note for Sara Lee’s account.</p>',
    timestamp: '5 April 2023 at 09:00',
  },
];

export default function RecentUpdates() {
  // Keep track of likes for each post
  const [likes, setLikes] = useState<{ [id: number]: number }>({});

  const handleLike = (id: number) => {
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div
      style={{
        maxHeight: '80vh', // screen height (adjust as needed)
        overflowY: 'auto',
        paddingRight: 8,
      }}
    >
      {data.map(post => (
        <Card key={post.id} variant="borderless" style={{ marginBottom: 16 }}>
          {/* Header */}
          <Row gutter={8} align="middle">
            <Col>
              <Avatar src={post.author.avatar} size={40} />
            </Col>
            <Col flex="auto">
              <Text strong>{post.author.name}</Text> created this contact.
            </Col>
          </Row>

          {/* Contact Info */}
          {post.contactInfo && (
            <Card type="inner" style={{ marginTop: 12 }}>
              <Space direction="vertical" size={2}>
                <Text><strong>Contact:</strong> {post.contactInfo.name}</Text>
                <Text><strong>Account Name:</strong> {post.contactInfo.account}</Text>
                <Text><strong>Phone:</strong> {post.contactInfo.phone}</Text>
                <Text><strong>Email:</strong> {post.contactInfo.email}</Text>
                <Text><strong>Contact Owner:</strong> {post.contactInfo.owner}</Text>
              </Space>
            </Card>
          )}

          {/* Post Content */}
          <div
            style={{ marginTop: 12 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Actions */}
          <Row gutter={8} style={{ marginTop: 12 }}>
            <Col>
              <Button type="text" icon={<CommentOutlined />}>
                Comment
              </Button>
            </Col>
            <Col>
              <Button
                type="text"
                icon={<LikeOutlined />}
                onClick={() => handleLike(post.id)}
              >
                Like ({likes[post.id] || 0})
              </Button>
            </Col>
          </Row>

          {/* Footer */}
          <Row style={{ marginTop: 8 }}>
            <Col span={24}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {post.timestamp} · {post.author.name}
              </Text>
            </Col>
          </Row>
        </Card>
      ))}
    </div>
  );
}
