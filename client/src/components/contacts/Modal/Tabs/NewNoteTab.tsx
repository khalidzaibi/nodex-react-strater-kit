import React, { useState } from "react";
import { Card, Form, Input, Select, Button } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { Option } = Select;

export default function NewNoteTab() {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");

  const handleSubmit = (values: any) => {
    const formValues = { ...values, description };
    console.log("New Note Values:", formValues);
  };

  return (
    <Card variant="borderless">
      <Form layout="vertical" form={form} onFinish={handleSubmit}>
        {/* Title */}
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Please enter a title" }]}
        >
          <Input placeholder="Enter note title" />
        </Form.Item>

        {/* Description */}
        <Form.Item label="Description">
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            placeholder="Enter note description..."
          />
        </Form.Item>

        {/* Visibility */}
        <Form.Item
          name="visibility"
          label="Visibility"
          initialValue="Yo Telecom"
          rules={[{ required: true, message: "Please select visibility" }]}
        >
          <Select style={{ width: 200 }}>
            <Option value="Yo Telecom">Yo Telecom</Option>
            <Option value="Public">Public</Option>
          </Select>
        </Form.Item>

        {/* Submit */}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save Note
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
