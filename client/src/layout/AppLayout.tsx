import {
  Layout,
  theme,
} from 'antd';
import { useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import Notifications from './Notifications';
import UserMenu from './UserMenu';
import Breadcrumbs from './Breadcrumbs';
import SidebarMenu from './SidebarMenu';

const { Header, Sider, Content } = Layout;

export default function AppLayout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // get theme tokens
  const { token } = theme.useToken();

  // Highlight current menu item
  const selectedKey = location.pathname.startsWith('/profile')
    ? 'profile'
    : 'users';

  return (
    <Layout style={{ minHeight: '100vh', background: token.colorBgLayout }}>
      {/* Sidebar */}
      <Sider
        breakpoint="lg"
        collapsedWidth={80}
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        style={{ background: token.colorBgContainer }}
        trigger={null} 
      >
        <Link to="/">
          <div
            style={{
              padding: 21,
              color: token.colorText,
              fontWeight: 700,
              fontSize: 18,
              textAlign: 'center',
              borderBottom: `1px solid ${token.colorBorderSecondary}`,
            }}
          > 🚀 YO </div>
        </Link>
        <SidebarMenu />
      </Sider>

      {/* Main Layout */}
      <Layout>
        {/* Header */}
        <Header
          style={{
            background: token.colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            boxShadow: token.boxShadowTertiary,
          }}
        >
          {/* Mobile menu trigger */}
          <div onClick={() => setCollapsed(!collapsed)} style={{ fontSize: 20, cursor: 'pointer' }}>
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
        
          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <Notifications />

            {/* User dropdown */}
            <UserMenu />
          </div>
        </Header>

        {/* Breadcrumb bar (separate row under header) */}
          <div
            style={{
              padding: '8px 14px',
              background: token.colorBgContainer,
              borderTop: `1px solid ${token.colorBorderSecondary}`, // divider line
            }}
          >
            <Breadcrumbs />
          </div>
        {/* Content */}
        <Content style={{ margin: 10 }}>
          <div
            style={{
              padding: 24,
              background: token.colorBgContainer,
              borderRadius: token.borderRadius,
              minHeight: '80vh',
              boxShadow: token.boxShadow,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
