import { Button, Card, Form, Input, Alert, theme, Row, Col, Image, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login } from '../store/slices/auth/authThunks';
import { objectLength } from '../utils/helper';
// import { GoogleOutlined, FacebookOutlined } from '@ant-design/icons';

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, message, token, errors } = useAppSelector((state) => state.auth);
  const { token: antdToken } = theme.useToken();
   const isDark = antdToken.colorBgBase === "#141414";
    const logoSrc = isDark
    ? "https://yotelecom.co.uk/wp-content/uploads/2025/05/yo-telecom-white-logo-x142.webp"
    : "https://yotelecom.co.uk/wp-content/uploads/2025/05/yo-telecom-logo-x143.webp";


  const onFinish = async (values: { email: string; password: string }) => {
    await dispatch(login(values)).unwrap();
    //alert('Login successful');
    // if (token) {
    //   navigate('/');
    // }
  };

  const cardStyles = {
    width: '80%',
    borderRadius: 8,
    boxShadow: antdToken.boxShadow,
    padding: 52,
    marginTop: 20,
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: antdToken.colorBgLayout,

      }}
    >
      <Card style={cardStyles}>
        <Row gutter={4} justify="center">
          <Col xs={24} sm={24} md={8} lg={8} xl={8} style={{ padding: 16 }}>
            {message && (
              <Alert type="error" message={message} style={{ marginBottom: 16 }} />
            )}
            <div style={{ textAlign: 'center' }}>
              <Image
                src={logoSrc}
                alt="logo"
                width={150}
                preview={false}
                style={{ marginBottom: 24 }}
              />
            </div>

            <Form
              layout="vertical"
              onFinish={onFinish}
              initialValues={{ email: 'admin@example.com', password: 'Admin@123' }}
            >
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true, type: 'email' }]}
                validateStatus={objectLength(errors) && errors?.email ? 'error' : undefined}
                help={objectLength(errors) && errors?.email}
              >
                <Input placeholder="you@example.com" />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[{ required: true, min: 6 }]}
                validateStatus={objectLength(errors) && errors?.password ? 'error' : undefined}
                help={objectLength(errors) && errors?.password}
              >
                <Input.Password placeholder="••••••" />
              </Form.Item>

              {/* Forgot Password */}
              <div style={{ textAlign: 'right', marginBottom: 12  }}>
                <Typography.Link style={{ color: '#E62F36'}} onClick={() => navigate('/forgot-password')}>
                  Forgot password?
                </Typography.Link>
              </div>

              {/* Login Button */}
              <Button type="primary" htmlType="submit" block loading={loading}>
                Login
              </Button>

              {/* Social Logins */}
              {/* <div style={{ marginTop: 24, textAlign: 'center' }}>
                <Typography.Text type="secondary">Or login with</Typography.Text>
                <div style={{ marginTop: 12 }}>
                  <Space>
                    <Button icon={<GoogleOutlined />} block>
                      Google
                    </Button>
                    <Button icon={<FacebookOutlined />} block>
                      Facebook
                    </Button>
                  </Space>
                </div>
              </div> */}

               {/* Signup Link */}
              {/* <div style={{ marginTop: 24, textAlign: 'center' }}>
                <Typography.Text>
                  Don’t have an account?{' '}
                  <Typography.Link onClick={() => navigate('/register')}>
                    Sign up
                  </Typography.Link>
                </Typography.Text>
              </div> */}
            </Form>
          </Col>
          <Col
  xs={24}
  sm={24}
  md={16}
  lg={16}
  xl={16}
  style={{
    position: 'relative',
    padding: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    color: '#fff',
  }}
>
  {/* Background Image */}
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage:
        'url("https://yotelecom.co.uk/wp-content/uploads/2022/01/our-core-values-blog-post-1536x864.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      zIndex: 1,
    }}
  />

  {/* Dark Overlay */}
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.1)', // 50% opacity
      zIndex: 2,
    }}
  />

  {/* Content */}
  {/* <div style={{ textAlign: 'center', zIndex: 3 }}>
    <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>
      Welcome to Yo Telecom
    </h1>
    <p style={{ fontSize: 18 }}>
      A Modern CRM Admin Template
    </p>
  </div> */}
</Col>

        </Row>
      </Card>
    </div>
  );
}
