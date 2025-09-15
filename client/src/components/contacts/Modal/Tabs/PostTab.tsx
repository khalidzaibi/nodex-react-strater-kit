import React, { useState } from 'react';
import { Card, Button, Row, Col, Select, message } from 'antd';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const { Option } = Select;

export default function PostTab() {
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState('Yo Telecom');

  const handlePost = () => {
    if (!content || content === '<p><br></p>') {
      message.warning('Please enter some content before posting!');
      return;
    }
    // onPost(content, visibility);
    setContent('');
  };

  return (
    <>
      <Card variant="borderless" style={{ marginBottom: 16 }}>
        {/* Editor */}
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          placeholder="Write your post..."
        />

        {/* Controls */}
        <Row gutter={8} style={{ marginTop: 8 }}>
          <Col flex="auto">
            <Select
              value={visibility}
              onChange={setVisibility}
              style={{ width: 160 }}
            >
              <Option value="Yo Telecom">Yo Telecom</Option>
              <Option value="Public">Public</Option>
            </Select>
          </Col>
          <Col>
            <Button type="primary" onClick={handlePost}>
              Share
            </Button>
          </Col>
        </Row>
      </Card>
    </>
  );
}
