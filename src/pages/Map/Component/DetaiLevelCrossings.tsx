import { useState } from 'react';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, message } from 'antd';
import 'antd/dist/reset.css';
import { ListItemMap } from './Common';
import { Collapse } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import AddDuongNgang from '@/pages/Category/Intersection/LevelCrossings/components/AddNew';
import { TrafficIntersectionApi } from '@/service/API';

type IntersectioInfoProps = {
  levelCrossingInfo: any;
  setLevelCrossingInfo: any;
};
const DetaiLevelCrossings = ({ levelCrossingInfo, setLevelCrossingInfo }: IntersectioInfoProps) => {
  const [activeModal, setActiveModal] = useState<number>(0);
  const handleDelete = async () => {
    try {
      await TrafficIntersectionApi.deleteTrafficIntersection(levelCrossingInfo.id);
      message.success('Xóa thành công');
      setLevelCrossingInfo(0);
    } catch (error: any) {
      message.error(`Xóa đường ngang thất bại: ${error?.response?.data?.errorDetail}`);
    }
    setActiveModal(0);
  };
  const onCancel = () => {
    setActiveModal(0);
  };

  const handleSubmitForm = (value: any) => {
    submitData(value);
    setActiveModal(0);
  };
  const submitData = async (value: any) => {
    try {
      const res = await TrafficIntersectionApi.updateTrafficIntersection(value);
      if (res) message.success('Cập nhật thành công');
    } catch (error: any) {
      message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
    }
  };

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
            label: 'Thông tin đường ngang',
            children: (
              <>
                <ListItemMap
                  dataSource={[
                    { typeAuName: 'Tên', numberOfAu: levelCrossingInfo?.name },
                    { typeAuName: 'Đường', numberOfAu: levelCrossingInfo?.categoryAreaName },
                    { typeAuName: 'Loại đường ngang', numberOfAu: levelCrossingInfo?.levelCrossingTypeName },
                    { typeAuName: 'Tình trạng', numberOfAu: levelCrossingInfo?.organizationName }
                  ]}
                />
                <div className='flex justify-center gap-2'>
                  <Button
                    onClick={() => {
                      setActiveModal(-1);
                    }}
                    danger
                    icon={<DeleteOutlined />}
                  />
                  <Button
                    onClick={() => {
                      setActiveModal(1);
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
                <ListItemMap isView dataSource={levelCrossingInfo?.listCTPT || []} data={levelCrossingInfo} />
              </>
            )
          }
        ]}
      />
      <DeleteModalConfirm
        name={levelCrossingInfo?.name}
        open={activeModal == -1}
        onCancel={onCancel}
        onConfirm={() => {
          handleDelete();
        }}
      ></DeleteModalConfirm>
      {activeModal === 1 && (
        <AddDuongNgang
          title={'Chinh sửa đường ngang (giao cắt đường sắt)'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          typeAction={'add'}
          setValueForm={levelCrossingInfo}
        />
      )}
    </div>
  );
};

export default DetaiLevelCrossings;
