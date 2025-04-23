import { useState } from 'react';
import { SolutionOutlined, TeamOutlined } from '@ant-design/icons';
import { Col, Row, Space } from 'antd';
import { BgImageBase64Obj } from '../types';
import { useAsyncEffect } from '@/hooks';

const ListCardThongKe = () => {
  const [bgImageBase64Obj, setBgImageBase64Obj] = useState<BgImageBase64Obj>();

  useAsyncEffect(async () => {
    getBgImageBase64();
  }, []);

  async function getBgImageBase64() {
    const { BG_IMAGE_STATISTIC_YELLOW_BASE64, BG_IMAGE_STATISTIC_GREEN_BASE64, BG_IMAGE_STATISTIC_BLUE_BASE64 } =
      await import('@/constants/base64');
    setBgImageBase64Obj({
      deXuat: BG_IMAGE_STATISTIC_YELLOW_BASE64,
      hoSo: BG_IMAGE_STATISTIC_GREEN_BASE64,
      doiTuong: BG_IMAGE_STATISTIC_BLUE_BASE64,
      lucLuong: BG_IMAGE_STATISTIC_BLUE_BASE64
    });
  }

  return (
    <Row
      gutter={[
        { xxl: 16, sm: 8 },
        { xxl: 16, sm: 8 }
      ]}
      align='stretch'
      justify='space-between'
    >
      <Col flex={1}>
        <div
          className='statistic-wrapper'
          aria-hidden={!bgImageBase64Obj?.deXuat}
          style={{ backgroundImage: `url(${bgImageBase64Obj?.deXuat})` }}
        >
          <div className='flex flex-col text-white'>
            <div className='flex justify-center text-xl'>
              <Space>
                <SolutionOutlined />
                Tuyển sinh
              </Space>
            </div>
            <div className='flex'>
              <Row className='w-full'>
                <Col span={12} className='flex items-center text-base'>
                  Chỉ tiêu:
                </Col>
                <Col span={12} className='flex items-center text-2xl'>
                  1000
                </Col>
              </Row>
            </div>
            <div className='flex'>
              <Row className='w-full'>
                <Col span={12} className='flex items-center text-base'>
                  Kết quả:
                </Col>
                <Col span={12} className='flex items-center text-2xl'>
                  978
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </Col>
      <Col flex={1}>
        <div
          className='statistic-wrapper'
          aria-hidden={!bgImageBase64Obj?.hoSo}
          style={{ backgroundImage: `url(${bgImageBase64Obj?.hoSo})` }}
        >
          <div className='flex flex-col text-xl text-white'>
            <div className='flex justify-center'>
              <Space>
                <TeamOutlined />
                Số lượng học viên
              </Space>
            </div>
            <div className='flex justify-center text-4xl text-white mt-4'>1000</div>
          </div>
        </div>
      </Col>
      <Col flex={1}>
        <div
          className='statistic-wrapper'
          aria-hidden={!bgImageBase64Obj?.doiTuong}
          style={{ backgroundImage: `url(${bgImageBase64Obj?.doiTuong})` }}
        >
          <div className='flex flex-col text-xl text-white'>
            <div className='flex justify-center'>
              <Space>
                <TeamOutlined />
                Số hợp tác, đào tạo
              </Space>
            </div>
            <div className='flex justify-center text-4xl text-white mt-4'>8979</div>
          </div>
        </div>
      </Col>
      <Col flex={1}>
        <div
          className='statistic-wrapper'
          aria-hidden={!bgImageBase64Obj?.lucLuong}
          style={{ backgroundImage: `url(${bgImageBase64Obj?.lucLuong})` }}
        >
          <div className='flex flex-col text-xl text-white'>
            <div className='flex justify-center'>
              <Space>
                <TeamOutlined />
                Số đề án, dự án
              </Space>
            </div>
            <div className='flex justify-center text-4xl text-white mt-4'>759</div>
          </div>
        </div>
      </Col>
      <Col flex={1}>
        <div
          className='statistic-wrapper'
          aria-hidden={!bgImageBase64Obj?.lucLuong}
          style={{ backgroundImage: `url(${bgImageBase64Obj?.deXuat})` }}
        >
          <div className='flex flex-col text-xl text-white'>
            <div className='flex justify-center'>
              <Space>
                <TeamOutlined />
                Kết quả tập huấn, bồi dưỡng
              </Space>
            </div>
            <div className='flex justify-center text-4xl text-white mt-4'>5768</div>
          </div>
        </div>
      </Col>
    </Row>
  );
};

export default ListCardThongKe;
