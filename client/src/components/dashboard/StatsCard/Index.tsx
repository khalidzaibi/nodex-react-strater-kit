import React from 'react';
import { Card, Flex, Typography } from 'antd';
import {
  BlockOutlined,
  CarOutlined,
  GroupOutlined,
  ShoppingOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import CountUp from 'react-countup';
import { green, red } from '@ant-design/colors';

import './StatsCards.css';

export default function StatsCards() {
  const STATS = [
    {
      icon: BlockOutlined,
      value: 1245,
      title: 'new packages',
      diff: 16,
      gradient: 'gradient-blue',
    },
    {
      icon: ShoppingOutlined,
      value: 8482,
      title: 'ready for shipping',
      diff: 18,
      gradient: 'gradient-orange',
    },
    {
      icon: CarOutlined,
      value: 747,
      title: 'in transit',
      diff: -20,
      gradient: 'gradient-green',
    },
    {
      icon: GroupOutlined,
      value: 10747,
      title: 'delivered',
      diff: -4.1,
      gradient: 'gradient-purple',
    },
  ];

  return (
    <Flex wrap="wrap" gap="large" className="stats-row">
      {STATS.map(({ icon, title, value, diff, gradient }) => {
        const IconComponent = icon;
        return (
          <Card
            key={title}
            className={`stats-card ${gradient}`}
            
          >
            <Flex vertical gap="middle" style={{ width: '100%' }}>
              {/* Icon in circle */}
              <div className="stats-icon">
                <IconComponent style={{ fontSize: 24, color: '#fff' }} />
              </div>

              {/* Title */}
              <Typography.Text className="stats-title">
                {title}
              </Typography.Text>

              {/* Numbers */}
              <Flex gap="small" align="center" justify="space-between">
                <Typography.Title level={2} className="stats-value">
                  <CountUp end={value} separator="," />
                </Typography.Title>
                <Typography.Text
                  strong
                  style={{
                    color: diff > 0 ? green[2] : red[2],
                    fontSize: 16,
                  }}
                >
                  {diff}%&nbsp;
                  {diff > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                </Typography.Text>
              </Flex>
            </Flex>
          </Card>
        );
      })}
    </Flex>
  );
}
