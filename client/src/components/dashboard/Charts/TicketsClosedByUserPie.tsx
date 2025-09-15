import React from 'react';
import { Card } from 'antd';
import { Pie } from '@ant-design/plots';

export default function TicketsClosedByUserPie() {
  const config = {
    data: [
      { type: 'Simon', value: 27 },
      { type: 'Garaham', value: 25 },
      { type: 'Jordan', value: 18 },
      { type: 'Karl', value: 15 },
      { type: 'Max', value: 10 },
      { type: 'Mark', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };

  return (
    <Card
      title="Tickets Closed By User Today"
      styles={{ body: { padding: 24, minHeight: 150 } }}
    >
      <Pie {...config} />;
    </Card>
  );
};
