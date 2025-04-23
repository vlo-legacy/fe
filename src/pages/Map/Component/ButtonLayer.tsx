import React from 'react';
import { CloseOutlined, PlusOutlined, SearchOutlined, UpOutlined } from '@ant-design/icons';
import { Dropdown, Input, Menu, Tooltip } from 'antd';
import { Image, MenuProps } from 'antd/lib';
import 'leaflet/dist/leaflet.css';
import 'mapbox-gl-leaflet';
import '../index.less';
import { Button } from '@/components/Atoms';
import { configPublicURL } from '@/service';

type ButtonLayerProps = {
  startMeasuring: (value: number) => void;
  selectPosition: (value: number) => void;
  setTypeSearch: any;
  setType: any;
};
const legendData = [
  { label: 'Tuyến đường', color: 'green' },
  { label: 'Đoạn đường', color: 'red' },
  { label: 'Đoạn mặt cắt', color: 'blue' },
  { label: 'Cầu lớn', color: 'pink' },
  { label: 'Cầu nhỏ', color: 'lightblue' },
  { label: 'Hầm đường bộ', color: 'orange' },
  { label: 'Đèn giao thông', icon: '🚦' },
  { label: 'Biển báo', icon: '🚧' }
];
const ButtonLayer: React.FC<ButtonLayerProps> = ({ startMeasuring, selectPosition, setTypeSearch, setType }) => {
  const itemsButton: MenuProps['items'] = [
    {
      label: 'Đường',
      key: '1',
      onClick: () => {
        startMeasuring(1);
      }
    },
    {
      label: 'Giao cắt đường sắt',
      key: '2',
      onClick: () => {
        startMeasuring(2);
      }
    },
    {
      label: 'Nút giao',
      key: '3',
      onClick: () => {
        selectPosition(3);
      }
    },
    {
      label: 'Cột đèn tín hiệu',
      key: '4',
      onClick: () => {
        selectPosition(4);
      }
    },
    {
      label: 'Hố ga đèn tín hiệu',
      key: '5',
      onClick: () => {
        selectPosition(5);
      }
    },
    {
      label: 'Đường cáp',
      key: '6',
      onClick: () => {
        selectPosition(6);
      }
    }
  ];
  const itemsSearch: MenuProps['items'] = [
    {
      label: 'Tuyến đường',
      key: '1',
      onClick: () => {
        setTypeSearch(1);
      }
    },
    {
      label: 'Đoạn đường',
      key: '2',
      onClick: () => {
        setTypeSearch(2);
      }
    },
    {
      label: 'Đoạn mặt cắt',
      key: '3',
      onClick: () => {
        setTypeSearch(3);
      }
    },
    {
      label: 'Cầu',
      key: '4',
      onClick: () => {
        setTypeSearch(4);
      }
    },
    {
      label: 'Hầm',
      key: '5',
      onClick: () => {
        setTypeSearch(5);
      }
    },
    {
      label: 'Đường ngang (Giao cắt đường sắt)',
      key: '6',
      onClick: () => {
        setTypeSearch(6);
      }
    },
    {
      label: 'Công trình phụ trợ',
      key: '7',
      onClick: () => {
        setTypeSearch(7);
      }
    }
  ];
  const legendMenu = (
    <Menu className='legend-box'>
      {legendData.map((item, index) => (
        <Menu.Item key={index} className='legend-item'>
          {item.icon ? (
            <span style={{ fontSize: 18, marginRight: 8 }}>{item.icon}</span>
          ) : (
            <span
              style={{
                display: 'inline-block',
                width: 20,
                height: 4,
                backgroundColor: item.color,
                marginRight: 8
              }}
            ></span>
          )}
          {item.label}
        </Menu.Item>
      ))}
    </Menu>
  );
  return (
    <div className='group-button-layer'>
      <div className='search-map'>
        <SearchOutlined style={{ fontSize: 18, marginRight: 8 }} />
        <Input
          placeholder='Tìm kiếm'
          bordered={false}
          style={{ flex: 1 }}
          allowClear={{
            clearIcon: <CloseOutlined />
          }}
        />
        <Dropdown
          menu={{ items: itemsSearch }}
          trigger={['click']}
          placement='bottomLeft'
          arrow
          className='cursor-pointer'
        >
          <Image src={`${configPublicURL}/img/search-map.svg`} preview={false} />
        </Dropdown>
      </div>
      <Dropdown
        menu={{
          items: [
            {
              label: '0m',
              key: '1',
              onClick: () => { }
            },
            {
              label: '100m',
              key: '2',
              onClick: () => { }
            },
            {
              label: '200m',
              key: '3',
              onClick: () => { }
            }
          ]
        }}
        trigger={['click']}
        placement='bottomLeft'
        arrow
        className='cursor-pointer radius-button'
      >
        <Tooltip title='Quét bán kính'>
          <Button
            className='w-[30px] h-[30px]'
            icon={<Image src={`${configPublicURL}/img/radius.svg`} width={32} height={32} preview={false} />}
          ></Button>
        </Tooltip>
      </Dropdown>
      {/* <Dropdown
        menu={{ items: itemsButton }}
        trigger={['click']}
        placement='bottomRight'
        arrow
        className='cursor-pointer button-add-obj'
      >
        <Button onClick={() => setType(0)} style={{ borderRadius: '50%' }}>
          <PlusOutlined style={{ fontSize: 24 }} />
        </Button>
      </Dropdown> */}
      <Dropdown overlay={legendMenu} trigger={['click']} placement='topRight'>
        <span className='legend-span'>
          <div>Chú thích</div>
          <UpOutlined style={{ fontSize: 14 }} />
        </span>
      </Dropdown>
    </div>
  );
};

export default ButtonLayer;
