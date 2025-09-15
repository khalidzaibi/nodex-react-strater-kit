import React, { useState } from "react";
import { Card, Form, Input, Select, Button, Row, Col } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { Option } = Select;

export default function LinkTab() {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("Yo Telecom");

  const handleSubmit = (values: any) => {
    const formValues = { ...values, description, visibility };
    console.log("New Link Values:", formValues);
    form.resetFields();
    setDescription("");
    setVisibility("Yo Telecom");
  };

  return (
    <Card variant="borderless">
      <Form layout="vertical" form={form} onFinish={handleSubmit}>
        <Row gutter={16}>
          {/* Link URL */}
          <Col span={12}>
            <Form.Item
              name="linkURL"
              label="Link URL"
              rules={[{ required: true, message: "Please enter a URL" }]}
            >
              <Input placeholder="http://example.com" />
            </Form.Item>
          </Col>

          {/* Link Name */}
          <Col span={12}>
            <Form.Item
              name="linkName"
              label="Link Name"
              rules={[{ required: true, message: "Please enter link name" }]}
            >
              <Input placeholder="Enter link name" />
            </Form.Item>
          </Col>
        </Row>

        {/* Description */}
        <Form.Item label="Description">
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            placeholder="Enter link description..."
          />
        </Form.Item>

        <Row justify="space-between" align="middle">
          {/* Visibility */}
          <Col>
            <Form.Item
              name="visibility"
              label="Visibility"
              initialValue={visibility}
            >
              <Select
                style={{ width: 200 }}
                value={visibility}
                onChange={setVisibility}
              >
                <Option value="Yo Telecom">Yo Telecom</Option>
                <Option value="Public">Public</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Share Button */}
          <Col>
            <Button type="primary" onClick={() => form.submit()}>
              Share
            </Button>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}
