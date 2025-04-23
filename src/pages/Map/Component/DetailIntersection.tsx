import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, message } from 'antd';
import 'antd/dist/reset.css';
import { ListItemMap } from './Common';
import { Collapse } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import AddNutGiao from '@/pages/Category/Intersection/TrafficIntersection/components/AddNew';
import { TrafficIntersectionApi } from '@/service/API';

type IntersectioInfoProps = {
  intersectionInfo: any;
  setIntersectionInfo: any;
};
const DetailIntersection = ({ setIntersectionInfo }: IntersectioInfoProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<number>(0);
  const [data, setData] = useState<any>();
  const handleDelete = async () => {
    try {
      await TrafficIntersectionApi.deleteTrafficIntersection(data.id);
      message.success('Xóa thành công');
      setIntersectionInfo(0);
    } catch (error: any) {
      message.error(`Xóa loại nút giao thất bại: ${error?.response?.data?.errorDetail}`);
    }
    setIsModalOpen(false);
  };
  const onCancel = () => {
    setIsModalOpen(false);
    setActiveModal(0);
  };
  const onInit = async () => {
    const res = await TrafficIntersectionApi.getDetailTrafficIntersection(3);
    setData(res);
  };

  const handleSubmitForm = (value: any, listImage: any) => {
    const formData = new FormData();
    formData.append('data ', JSON.stringify(value));
    if (listImage) {
      const file = listImage[0];
      formData.append('image', file?.originFileObj || null);
    }
    submitData(formData, activeModal);
    setActiveModal(0);
  };
  const submitData = async (value: any, type: any) => {
    if (type === 3) {
      try {
        const res = await TrafficIntersectionApi.updateTrafficIntersection(value);
        if (res) message.success('Cập nhật thành công');
        onInit();
      } catch (error: any) {
        message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
      }
    }
    setIsModalOpen(false);
  };

  useEffect(() => {
    onInit();
  }, []);

  return (
    // <Layout style={{ height: 'calc(100vh - 130px)' }}>
    <div>
      <Collapse
        style={{ height: 'calc(100vh - 146px)', overflow: 'auto' }}
        defaultActiveKey={['1', '2', '3', '4']}
        expandIconPosition='end'
        items={[
          {
            key: '1',
            label: 'Thông tin nút giao',
            children: (
              <>
                <ListItemMap
                  dataSource={[
                    { typeAuName: 'Tên nút giao', numberOfAu: data?.name },
                    { typeAuName: 'Địa phận', numberOfAu: data?.categoryAreaName },
                    { typeAuName: 'Loại nút giao', numberOfAu: data?.typeDescription },
                    { typeAuName: 'Đơn vị quản lý', numberOfAu: data?.organizationName },
                    { typeAuName: 'Trạng thái', numberOfAu: data?.statusDescription },
                    { typeAuName: 'Ngày áp dụng', numberOfAu: data?.applyDate },
                    { typeAuName: 'Danh sách đường thuộc nút', numberOfAu: <a> Xem chi tiết </a> }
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
        <AddNutGiao
          title={'Cập nhật nút giao'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          typeAction={'edit'}
          setValueForm={data}
        />
      )}
    </div>
  );
};

export default DetailIntersection;
