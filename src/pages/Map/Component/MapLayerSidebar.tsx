import { useState } from 'react';
import { DownOutlined } from '@ant-design/icons';
import { Tree } from 'antd';
import 'antd/dist/reset.css';

const treeData = [
  {
    title: 'Đường bộ',
    children: [
      { title: 'Tuyến đường', key: 'ROAD_ROUTE' },
      { title: 'Đoạn đường theo địa phận', key: 'ROAD_DISTANCES' },
      { title: 'Đoạn đường theo mặt cắt', key: 'ROAD_FACE' }
    ]
  },
  {
    title: 'Cầu đường bộ',
    children: [
      { title: 'Cầu lớn', key: 'BIG_BRIDGE' },
      { title: 'Cầu khác', key: 'OTHER_BRIDGE' }
    ]
  },
  {
    title: 'Hầm đường bộ',
    key: 'ROAD_TUNEL'
  },
  {
    title: 'Giao cắt đường bộ',
    key: '0-2',
    children: [
      { title: 'Đường ngang (Giao cắt đường sắt)', key: 'LEVEL_CROSSING' },
      { title: 'Nút giao thông', key: '0-2-1' },
      { title: 'Đấu nối', key: '0-2-2' }
    ]
  },
  {
    title: 'Công trình phụ trợ',
    key: '0-4'
  }
];

type MapLayerProps = {
  checkedKeys: any;
  setCheckedKeys: any;
};
const MapLayerSidebar = ({ checkedKeys, setCheckedKeys }: MapLayerProps) => {
  const findNodeByKey = (nodes: any[], key: string): any => {
    for (const node of nodes) {
      if (node.key === key) return node;
      if (node.children) {
        const found = findNodeByKey(node.children, key);
        if (found) return found;
      }
    }
    return null;
  };

  const onCheck = (checkedKeysValue: any) => {
    const allChecked = Array.isArray(checkedKeysValue) ? checkedKeysValue : checkedKeysValue.checked;

    const leafKeys = allChecked.filter((key: any) => {
      const node = findNodeByKey(treeData, key);
      return node && !node.children;
    });

    setCheckedKeys(leafKeys);
  };
  return (
    // <Layout style={{ height: 'calc(100vh - 130px)' }}>
    //   <Sider
    //     // collapsible
    //     collapsed={collapsed}
    //     onCollapse={(value) => setCollapsed(value)}
    //     width={collapsed ? 0 : 300}
    //     style={{ background: '#fff', padding: '16px' }}
    //   >
    <div className='w-full'>
      <Tree
        className='bg-map-transparent'
        style={{ height: 'calc(100vh - 114px)' }}
        checkable
        defaultExpandAll
        switcherIcon={<DownOutlined />}
        treeData={treeData}
        checkedKeys={checkedKeys}
        onCheck={onCheck}
      />
    </div>
    //   </Sider>
    // </Layout>
  );
};

export default MapLayerSidebar;
