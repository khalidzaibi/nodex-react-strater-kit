import { Button, Col, Divider, Drawer, Form, Input, Row, Select, Space } from 'antd';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { CONTACT_SLICE_NAME } from '../../../constants/contacts';
import { setCreateDrawer } from '../../../store/slices/contacts/contactSlice';

const { Option } = Select;

export default function Index() {
  const dispatch = useAppDispatch();
  const { createDrawer } = useAppSelector((state) => state[CONTACT_SLICE_NAME]);

  const onClose = () => {
    dispatch(setCreateDrawer(false));
  };

  return (
    <>
      <Drawer
        title="New Contact"
        width={720}
        onClose={onClose}
        open={createDrawer}
        maskClosable={false}
        footer={
          <Space>
            <Button  onClick={onClose}>Cancel</Button>
            <Button  onClick={onClose} type="primary">
              Submit
            </Button>
          </Space>
        }
      >
        {/* 👇 Global small size applied */}
        <Form layout="vertical" >
          
          {/* Contact Information */}
          <Divider orientation="left">Contact Information</Divider>
          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="salutation" label="Salutation">
                <Select placeholder="--None--">
                  <Option value="mr">Mr.</Option>
                  <Option value="mrs">Mrs.</Option>
                  <Option value="ms">Ms.</Option>
                  <Option value="dr">Dr.</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item
                name="contactOwner"
                label="Contact Owner"
                rules={[{ required: true, message: 'Please select contact owner' }]}
              >
                <Select placeholder="Select owner">
                  <Option value="muhammad">Muhammad Khalid</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="firstName" label="First Name">
                <Input placeholder="Enter first name" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item name="middleName" label="Middle Name">
                <Input placeholder="Enter middle name" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true, message: 'Last name is required' }]}
              >
                <Input placeholder="Enter last name" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="suffix" label="Suffix">
                <Input placeholder="Enter suffix" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item
                name="accountName"
                label="Account Name"
                rules={[{ required: true, message: 'Account name is required' }]}
              >
                <Input placeholder="Enter account name" />
              </Form.Item>
            </Col>
          </Row>

          {/* Supportal */}
          <Divider orientation="left">Supportal</Divider>
          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="supportalAccount" label="Supportal Account">
                <Input placeholder="Enter supportal account" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item name="username" label="Username">
                <Input placeholder="Enter username" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item name="password" label="Password">
                <Input.Password placeholder="Enter password" />
              </Form.Item>
            </Col>
          </Row>

          {/* Contact Info */}
          <Divider orientation="left">Contact Info</Divider>
          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="title" label="Title">
                <Input placeholder="Enter title" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item
                name="phone"
                label="Phone"
                rules={[{ required: true, message: 'Phone is required' }]}
              >
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item name="role" label="Role/Position">
                <Input placeholder="Enter role/position" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} lg={8}>
              <Form.Item name="mobile" label="Mobile">
                <Input placeholder="Enter mobile number" />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8}>
              <Form.Item name="email" label="Email">
                <Input placeholder="Enter email address" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Drawer>
    </>
  );
}
