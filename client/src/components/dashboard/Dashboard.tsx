import StateCard from './StatsCard/Index';
import { Divider, Row, Col } from 'antd';
import  OpenTicketsBar from './Charts/OpenTicketsBar';
import TicketsClosedByUserPie from './Charts/TicketsClosedByUserPie';

export default function Dashboard() {
  return (
    <>
      <Divider orientation="left"> Dashboard </Divider>
      <Row gutter={4}>
        <Col span={24}>
          <StateCard />
        </Col>
      </Row>
      <Row gutter={4} style={{ marginTop: 20 }}>
        <Col span={12}>
          <OpenTicketsBar />
        </Col>
        <Col span={12}>
          <TicketsClosedByUserPie />
        </Col>
      </Row>
    </>
  );
}
