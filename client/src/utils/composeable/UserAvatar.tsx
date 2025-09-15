import React from 'react';
import { Avatar, Typography, theme } from 'antd';
import { getNameInitials } from '../helper';

type UserAvatarProps = {
  fullName: string;
  size?: number; // optional
};

export const UserAvatar = ({ fullName, size = 30 }: UserAvatarProps) => {
  const { token } = theme.useToken();
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Avatar
        size={size}
        shape="circle"
        style={{ backgroundColor: token.colorPrimary, color: '#fff' }}
      >
        {getNameInitials(fullName)}
      </Avatar>
      <Typography.Text style={{ marginLeft: 10 }}>{fullName}</Typography.Text>
    </div>
  );
};
