import React, { useState } from 'react';
import { Card, Button, Row, Col, Select, message, Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import PostContacts from './RecentUpdates';

const { Option } = Select;
const { Dragger } = Upload;

export default function FileTab() {
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState('Yo Telecom');
  const [fileList, setFileList] = useState<any[]>([]);

  const handlePost = () => {
    if ((!content || content === '<p><br></p>') && fileList.length === 0) {
      message.warning('Please add content or upload a file before posting!');
      return;
    }
    // 🚀 Submit logic here (content, visibility, fileList)
    console.log({ content, visibility, fileList });

    setContent('');
    setFileList([]);
    message.success('Post shared successfully!');
  };

  const uploadProps = {
    multiple: true,
    fileList,
    onChange(info: any) {
      setFileList(info.fileList);
    },
    beforeUpload: () => false, // Prevent auto upload
  };

  return (
    <>
      <Card variant="borderless" style={{ marginBottom: 16 }}>
        {/* File Drop Zone */}
        <Dragger 
          {...uploadProps} 
          style={{ marginBottom: 12, padding: '8px 0', minHeight: 80 }}
        >
          <p className="ant-upload-drag-icon" style={{ marginBottom: 4 }}>
            <InboxOutlined style={{ fontSize: 24 }} />
          </p>
          <p className="ant-upload-text" style={{ fontSize: 13, marginBottom: 0 }}>
            Drag & drop files here or click to upload
          </p>
        </Dragger>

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
