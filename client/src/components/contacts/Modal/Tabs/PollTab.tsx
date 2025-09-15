import React, { useState } from "react";
import { Card, Form, Input, Select, Button, Row, Col, Space } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";

const { Option } = Select;

export default function PollTab() {
  const [form] = Form.useForm();
  const [description, setDescription] = useState("");
  const [choices, setChoices] = useState<string[]>(["", ""]); // start with 2 choices
  const [visibility, setVisibility] = useState("Yo Telecom");

  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...choices];
    newChoices[index] = value;
    setChoices(newChoices);
  };

  const addChoice = () => setChoices([...choices, ""]);
  const removeChoice = (index: number) =>
    setChoices(choices.filter((_, i) => i !== index));

  const handleSubmit = () => {
    if (!description || description === "<p><br></p>") {
      alert("Please enter poll description");
      return;
    }
    if (choices.some(c => !c)) {
      alert("All choices must be filled");
      return;
    }

    const pollData = { description, choices, visibility };
    console.log("Poll Data:", pollData);
    form.resetFields();
    setDescription("");
    setChoices(["", ""]);
    setVisibility("Yo Telecom");
  };

  return (
    <Card variant="borderless">
      <Form layout="vertical" form={form}>
        {/* Description */}
        <Form.Item label="Description">
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            placeholder="Enter poll description..."
          />
        </Form.Item>

        {/* Choices */}
        <Form.Item label="Choices">
          <Space direction="vertical" style={{ width: "100%" }}>
            {choices.map((choice, index) => (
              <Row key={index} gutter={8} align="middle">
                <Col flex="auto">
                  <Input
                    placeholder={`Choice ${index + 1}`}
                    value={choice}
                    onChange={e => handleChoiceChange(index, e.target.value)}
                  />
                </Col>
                {choices.length > 2 && (
                  <Col>
                    <MinusCircleOutlined
                      style={{ fontSize: 20, color: "red" }}
                      onClick={() => removeChoice(index)}
                    />
                  </Col>
                )}
              </Row>
            ))}
            <Button
              type="dashed"
              onClick={addChoice}
              icon={<PlusOutlined />}
              style={{ marginTop: 8 }}
            >
              Add More Choice
            </Button>
          </Space>
        </Form.Item>

        {/* Visibility & Share */}
        <Row justify="space-between" align="middle">
          <Col>
            <Form.Item label="Visibility">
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
          <Col>
            <Button type="primary" onClick={handleSubmit}>
              Share
            </Button>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}
