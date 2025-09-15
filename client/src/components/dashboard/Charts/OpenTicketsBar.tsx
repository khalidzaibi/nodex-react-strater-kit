import React, { ReactNode, useEffect, useState } from 'react';
import { Card, CardProps, Alert, Spin } from 'antd';
import { Column } from '@ant-design/charts';

const data = [
  { type: 'Support', value: 16 },
  { type: 'Installation', value: 13 },
  { type: 'Escalation', value: 24 },
  { type: 'New Packages', value: 19 },
  { type: 'Urgent', value: 22 },
  { type: 'Closed', value: 9 },
  { type: 'Upgrade', value: 19 },
  { type: 'Completed', value: 15 },
];
export default function OpenTicketsBar(){
  const config = {
    data,
    xField: 'type',
    yField: 'value',
    style: {
      fill: ({ type }: { type: string }) => {
        if (type === 'Support' || type === 'Closed') {
          return '#22CBCC';
        }
        return '#2989FF';
      },
    },
    label: {
      text: (originData : any) => {
        const val = parseFloat(originData.value);
        if (val < 0.05) {
          return (val * 100).toFixed(1) + '%';
        }
        return '';
      },
      offset: 10,
    },
    legend: false,
  }; 
  return (
    <Card title="Open Tickets">
     <Column {...config} />
    </Card>
  );
};
