import { Menu } from 'antd';
import {
  HomeFilled,
  TeamOutlined,
  UserOutlined,
  PlusOutlined,
  UnorderedListOutlined,
  EditOutlined,
  ContactsOutlined,
  IdcardOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

export default function SidebarMenu() {
  const location = useLocation();

  // first path segment (root, users, profile, etc.)
  const firstSegment = location.pathname.split('/')[1] || 'dashboard';

  // map segments → menu keys
  const routeToKey: Record<string, string> = {
    '': 'dashboard',
    users: 'users',
    profile: 'profile',
    contacts: 'contacts',
    calendar: 'calendar',
  };

  const selectedKey = routeToKey[firstSegment] || 'dashboard';

  return (
    <Menu
      theme="light"
      mode="inline"
      selectedKeys={[selectedKey]} // highlights correct parent
      defaultOpenKeys={[selectedKey]} // auto expand parent
      items={[
        {
          key: 'dashboard',
          icon: <HomeFilled />,
          label: <Link to="/">Dashboard</Link>,
        },
        {
          key: 'calendar',
          icon: <CalendarOutlined />,
          label: <Link to="/calendar">Calendar</Link>,
        },
        {
          key: 'contacts',
          icon: <IdcardOutlined  />,
          label: 'Contacts',
          children: [
            {
              key: 'contact-all',
              icon: <ContactsOutlined />,
              label: <Link to="/contacts">All Contacts</Link>,
            },
          ],
        },
        {
          key: 'users',
          icon: <TeamOutlined />,
          label: 'Users',
          children: [
            {
              key: 'users-all',
              icon: <UnorderedListOutlined />,
              label: <Link to="/users">All Users</Link>,
            },
            {
              key: 'users-create',
              icon: <PlusOutlined />,
              label: <Link to="/users/create">Create User</Link>,
            },
          ],
        },
        {
          key: 'profile',
          icon: <UserOutlined />,
          label: 'Profile',
          children: [
            {
              key: 'profile-view',
              icon: <UserOutlined />,
              label: <Link to="/profile">View Profile</Link>,
            },
            {
              key: 'profile-edit',
              icon: <EditOutlined />,
              label: <Link to="/profile/edit">Edit Profile</Link>,
            },
          ],
        },
      ]}
    />
  );
}
