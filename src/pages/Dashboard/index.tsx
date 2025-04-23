import { Col, Row } from 'antd';
import { MapFake } from './components/MapFake';
import PieChart from './components/PieChart';
import './index.less';
// import TabDanhSachCongViecChoThucHien from './components/TabDanhSachCongViecChoThucHien';
import { Container } from '@/components/Atoms';

const Dashboard = () => {
  return (
    <Container className='dashboard'>
      <div className='p-4 flex flex-col gap-4 h-full'>
        <div>
          <Row>
            <Col span={12}>
              <PieChart />
            </Col>
            <Col span={12}>
              <MapFake />
            </Col>
          </Row>
        </div>
      </div>
    </Container>
  );
};

export default Dashboard;
