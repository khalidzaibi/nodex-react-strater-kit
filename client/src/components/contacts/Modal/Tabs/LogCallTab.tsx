import React, { useState } from "react";
import { Card, Form, Input, Select, DatePicker, Button, Row, Col } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { Option } = Select;

export default function LogCallTab() {
  const [form] = Form.useForm();
  const [comments, setComments] = useState("");

  const handleSubmit = (values: any) => {
    const formValues = { ...values, comments };
    console.log("Log Call Values:", formValues);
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

          {/* Name */}
          <Col span={12}>
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: "Please select a name type" }]}
            >
              <Select placeholder="Select Name">
                <Option value="Contact">Contact</Option>
                <Option value="Lead">Lead</Option>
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
                placeholder="Enter call comments..."
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Name Lookup */}
          <Col span={12}>
            <Form.Item name="nameLookup" label="Name Lookup">
              <Input placeholder="Search Name..." />
            </Form.Item>
          </Col>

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
        </Row>

        <Row gutter={16}>
          {/* Related To Lookup */}
          <Col span={12}>
            <Form.Item name="relatedToLookup" label="Related To Lookup">
              <Input placeholder="Search Related..." />
            </Form.Item>
          </Col>

          {/* Call Back Datetime */}
          <Col span={12}>
            <Form.Item
              name="callbackDatetime"
              label="Call Back Datetime"
              rules={[{ required: true, message: "Please select a date and time" }]}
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
        <Row justify="end">
          <Col>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Log Call
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}
