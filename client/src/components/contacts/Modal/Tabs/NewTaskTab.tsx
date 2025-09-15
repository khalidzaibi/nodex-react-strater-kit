import React, { useState } from "react";
import { Card, Form, Input, Select, DatePicker, Button, Row, Col } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { Option } = Select;

export default function NewTaskTab() {
  const [form] = Form.useForm();
  const [comments, setComments] = useState("");

  const handleSubmit = (values: any) => {
    const formValues = { ...values, comments };
    console.log("New Task Values:", formValues);
  };

  return (
    <Card variant="borderless">
      <Form layout="vertical" form={form} onFinish={handleSubmit}>
        <Row gutter={16}>
          {/* Subject */}
          <Col span={12}>
            <Form.Item
              name="subject"
              label="Subject"
              rules={[{ required: true, message: "Please select a subject" }]}
            >
              <Select placeholder="Select Subject">
                <Option value="Call">Call</Option>
                <Option value="Send Proposal">Send Proposal</Option>
                <Option value="Chase">Chase</Option>
                <Option value="Get Decision">Get Decision</Option>
                <Option value="Dem Notes">Dem Notes</Option>
                <Option value="Whatsapped">Whatsapped</Option>
                <Option value="CheckIn">Call for Check-In / Referrals</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Assigned To */}
          <Col span={12}>
            <Form.Item
              name="assignedTo"
              label="Assigned To"
              rules={[{ required: true, message: "Please select assignee" }]}
            >
              <Select placeholder="Select User">
                <Option value="Muhammad Khalid">Muhammad Khalid</Option>
                <Option value="Other">Other User</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        {/* Comments with Editor */}
        <Row>
          <Col span={24}>
            <Form.Item label="Comments">
              <ReactQuill
                theme="snow"
                value={comments}
                onChange={setComments}
                placeholder="Enter task details..."
                style={{ height: 150, marginBottom: 40 }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Related To */}
          <Col span={12}>
            <Form.Item
              name="relatedTo"
              label="Related To"
              rules={[{ required: true, message: "Please select related entity" }]}
            >
              <Select placeholder="Select Related To">
                <Option value="Opportunity">Opportunity</Option>
                <Option value="Account">Account</Option>
                <Option value="Complain">Complain</Option>
                <Option value="Case">Case</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Name */}
          <Col span={12}>
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: "Please select name type" }]}
            >
              <Select placeholder="Select Name">
                <Option value="Contact">Contact</Option>
                <Option value="Lead">Lead</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Due Date */}
          <Col span={12}>
            <Form.Item
              name="dueDate"
              label="Due Date"
              rules={[{ required: true, message: "Please select due date" }]}
            >
              <DatePicker style={{ width: "100%" }} placeholder="Select date" />
            </Form.Item>
          </Col>

          {/* Call Back Datetime */}
          <Col span={12}>
            <Form.Item
              name="callbackDatetime"
              label="Call Back Datetime"
            >
              <DatePicker
                showTime
                style={{ width: "100%" }}
                placeholder="Select date & time"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Submit Button */}
        <Row justify={"end"}>
          <Col>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Create Task
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}
