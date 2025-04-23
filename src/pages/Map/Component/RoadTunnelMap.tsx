import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, message } from 'antd';
import 'antd/dist/reset.css';
import { ListItemMap } from './Common';
import { Collapse } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { LOCAL_STORAGE } from '@/constants/common';
import { AddNew } from '@/pages/Category/RoadBridge/TypeRoadTunnel/components/AddNew';
import { TrafficIntersectionApi, TypeRoadTunnelApi } from '@/service/API';

type TunnelInfoProps = {
  tunnelInfo: any;
  setTunnelInfo: any;
};
const RoadTunnelMap = ({ setTunnelInfo, tunnelInfo }: TunnelInfoProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<number>(0);
  const [data, setData] = useState<any>();
  const [listDataDoanDuong, setListDataDoanDuong] = useState<any>([]);

  const handleDelete = async () => {
    try {
      await TypeRoadTunnelApi.deleteRoadTunnel(data.id);
      message.success('Xóa thành công');
      setTunnelInfo(0);
    } catch (error: any) {
      message.error(`Xóa loại hầm đường bộ thất bại: ${error?.response?.data?.errorDetail}`);
    }
    setIsModalOpen(false);
  };
  const onCancel = () => {
    setIsModalOpen(false);
    setActiveModal(0);
  };
  const onInit = async () => {
    // const res = await TypeRoadTunnelApi.getDetailRoadTunnel(3);
    setData(tunnelInfo);
  };

  const handleSubmitForm = (value: any) => {
    submitData(value, activeModal);
    setActiveModal(0);
  };

  const submitData = async (value: any, type: any) => {
    if (type === 3) {
      try {
        const res = await TypeRoadTunnelApi.updateRoadTunnel(value);
        if (res) message.success('Cập nhật thành công');
        onInit();
      } catch (error: any) {
        message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
      }
    }
    setIsModalOpen(false);
  };

  const getListDoanDuong = async () => {
    const userInfo = localStorage.getItem(LOCAL_STORAGE.USER_INFO);
    const user = JSON.parse(userInfo ? userInfo : '');
    try {
      const res = await TrafficIntersectionApi.getListRoad({
        page: 0,
        size: 1000,
        organizationId: user.unitManagement
      });
      setListDataDoanDuong(res.data.content);
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    onInit();
    getListDoanDuong();
  }, []);

  return (
    <div>
      <Collapse
        style={{ height: 'calc(100vh - 146px)', overflow: 'auto' }}
        defaultActiveKey={['1', '2', '3', '4']}
        expandIconPosition='end'
        items={[
          {
            key: '1',
            label: 'Thông tin hầm đường bộ',
            children: (
              <>
                <ListItemMap
                  dataSource={[
                    { typeAuName: 'Hầm đường bộ', numberOfAu: data?.name },
                    { typeAuName: 'Loại hầm', numberOfAu: data?.tunnelTypeName },
                    { typeAuName: 'Chiều dài (m)', numberOfAu: data?.length },
                    { typeAuName: 'Chiều rộng (m)', numberOfAu: data?.width },
                    { typeAuName: 'Chiều cao (m)', numberOfAu: data?.height },
                    { typeAuName: 'Tình trạng', numberOfAu: data?.statusName },
                    { typeAuName: 'Số lượng cửa hầm', numberOfAu: data?.numberOfEntrances }
                  ]}
                />
                <div className='flex justify-center gap-2'>
                  <Button
                    onClick={() => {
                      setIsModalOpen(true);
                      setActiveModal(-1);
                    }}
                    danger
                    icon={<DeleteOutlined />}
                  />
                  <Button
                    onClick={() => {
                      setIsModalOpen(true);
                      setActiveModal(3);
                    }}
                    icon={<EditOutlined />}
                  />
                </div>
              </>
            )
          },
          {
            key: '2',
            label: 'Công trình phụ trợ',
            children: (
              <>
                <ListItemMap isView dataSource={tunnelInfo?.listCTPT || []} data={tunnelInfo} />
              </>
            )
          }
        ]}
      />
      <DeleteModalConfirm
        name={data?.name}
        open={isModalOpen && activeModal == -1}
        onCancel={onCancel}
        onConfirm={() => {
          handleDelete();
        }}
      ></DeleteModalConfirm>
      {isModalOpen && activeModal === 3 && (
        <AddNew
          title={'Cập nhật hầm đường bộ'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          typeAction={'edit'}
          setValueForm={data}
          listDataDoanDuong={listDataDoanDuong}
        />
      )}
    </div>
  );
};

export default RoadTunnelMap;
