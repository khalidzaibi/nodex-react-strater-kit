import React, { useState } from "react";
import { Card, Form, Input, Select, DatePicker, Button, Row, Col } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { Option } = Select;

export default function NewEventTab() {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");

  const handleSubmit = (values: any) => {
    const formValues = { ...values, description };
    console.log("New Event Values:", formValues);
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
              rules={[{ required: true, message: "Please select subject" }]}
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

          {/* Location */}
          <Col span={12}>
            <Form.Item name="location" label="Location">
              <Input placeholder="Enter event location" />
            </Form.Item>
          </Col>
        </Row>

        {/* Description (Editor) */}
        <Row>
          <Col span={24}>
            <Form.Item label="Description">
              <ReactQuill
                theme="snow"
                value={description}
                onChange={setDescription}
                placeholder="Enter event description..."
                style={{ height: 150, marginBottom: 40 }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Start DateTime */}
          <Col span={12}>
            <Form.Item
              name="startDate"
              label="Start"
              rules={[{ required: true, message: "Please select start date/time" }]}
            >
              <DatePicker
                showTime
                style={{ width: "100%" }}
                placeholder="Select start date & time"
              />
            </Form.Item>
          </Col>

          {/* End DateTime */}
          <Col span={12}>
            <Form.Item
              name="endDate"
              label="End"
              rules={[{ required: true, message: "Please select end date/time" }]}
            >
              <DatePicker
                showTime
                style={{ width: "100%" }}
                placeholder="Select end date & time"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Name */}
          <Col span={12}>
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: "Please select name" }]}
            >
              <Select placeholder="Select Name">
                <Option value="Contact">Contact</Option>
                <Option value="Lead">Lead</Option>
              </Select>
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

        {/* Submit Button */}
        <Row justify={"end"}>
          <Col>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Create Event
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}
