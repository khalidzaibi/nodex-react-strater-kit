import { Dropdown, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/auth/authThunks';


export default function UserMenu() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const currentUser =
    user || JSON.parse(localStorage.getItem('user') || '{}');

  return (
     <Dropdown
        menu={{
        items: [
            {
            key: 'profile',
            label: <Link to="/profile">Profile</Link>,
            icon: <UserOutlined />,
            },
            { type: 'divider' },
            {
            key: 'logout',
            label: <span onClick={() => dispatch(logout()).unwrap()}>Logout</span>,
            icon: <LogoutOutlined />,
            },
        ],
        }}
    >
        <div
        style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            gap: 8,
        }}
        >
        <Avatar icon={<UserOutlined />} />
        <span>{currentUser?.name || 'Guest'}</span>
        </div>
    </Dropdown>
  );
}
