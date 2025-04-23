import { useEffect, useState } from 'react';
import { message } from 'antd';
import 'antd/dist/reset.css';
import { useNavigate } from 'react-router-dom';
import { getDetailMapItem, getDetailRoad, renderColapsedItemDoan, renderColapsedItemDoanCat, renderColapsedItemDuong } from './Common';
import { Collapse } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { useAppDispatch } from '@/hooks';
import AddDoanCat from '@/pages/Road/RoadCutFace/components/ModalAdd';
import AddDuong from '@/pages/Road/RoadRoute/components/ModalAdd';
import AddDoanDuong from '@/pages/Road/RoadStage/components/ModalAdd';
import { RoadCutFaceApi, RoadRouteApi, RoadStageApi } from '@/service/API';
import { startAuthLoading, stopAuthLoading } from '@/store/slices/loading';

type RoadInfoProps = {
  roadInfo: any;
  setRoadInfo: any;
};
const DetailRoad = ({ roadInfo, setRoadInfo }: RoadInfoProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<number>(0);
  const [roadDistanceInfo, setRoadDistanceInfo] = useState<any>('');
  const [roadFaceInfo, setRoadFaceInfo] = useState<any>('');
  const onCancel = () => {
    setIsModalOpen(false);
    setActiveModal(0);
  };

  const handleSubmitForm = (value: any) => {
    submitData(value, activeModal);
    setActiveModal(0);
  };
  const submitData = async (value: any, type: any) => {
    if (type === 1) {
      try {
        if (value.id !== undefined) {
          const res = await RoadRouteApi.update(value);
          if (res) {
            message.success('Cập nhật thành công');
            setRoadInfo((pre: any) => ({ ...pre, ...value }));
          }
        }
      } catch (error: any) {
        message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
      }
    }
    if (type === 2) {
      try {
        if (value.id !== undefined) {
          const res = await RoadStageApi.update(value);
          if (res) {
            message.success('Cập nhật thành công');
            setRoadDistanceInfo((pre: any) => ({ ...pre, ...value }));
          }
        }
      } catch (error: any) {
        message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
      }
    }
    if (type === 3) {
      try {
        if (value.id !== undefined) {
          const res = await RoadCutFaceApi.update(value);
          if (res) {
            message.success('Cập nhật thành công');
            setRoadFaceInfo((pre: any) => ({ ...pre, ...value }));
          }
        }
      } catch (error: any) {
        message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`);
      }
    }
    setIsModalOpen(false);
  };
  const handleDelete = async () => {
    setIsModalOpen(false);
    try {
      if (roadFaceInfo.id !== undefined) {
        await RoadCutFaceApi.deletes(roadFaceInfo.id);
        message.success('Xóa thành công');
        setRoadInfo('');
        return;
      } else if (roadDistanceInfo.id !== undefined) {
        await RoadStageApi.deletes(roadDistanceInfo.id);
        message.success('Xóa thành công');
        setRoadDistanceInfo('');
        return;
      } else {
        await RoadRouteApi.deletes(roadInfo.id);
        message.success('Xóa thành công');
        setRoadFaceInfo('');
        return;
      }
    } catch (error: any) {
      message.error(`Xóa thất bại: ${error?.response?.data?.errorDetail}`);
    }
  };
  const handleSelectDoan = async (id: string) => {
    dispatch(startAuthLoading());
    await getDetailMapItem('ROAD_DISTANCE', id, setRoadDistanceInfo);
    dispatch(stopAuthLoading());
  };
  const handleSelectdDoanCat = async (id: string) => {
    dispatch(startAuthLoading());
    await getDetailMapItem('ROAD_FACE', id, setRoadFaceInfo);
    dispatch(stopAuthLoading());
  };
  useEffect(() => {
    setRoadFaceInfo('');
    setRoadDistanceInfo('');
  }, [roadInfo]);
  return (
    // <Layout style={{ height: 'calc(100vh - 130px)' }}>
    <div>
      <Collapse
        style={{ height: 'calc(100vh - 146px)', overflow: 'auto' }}
        defaultActiveKey={['1', '2', '3', '4']}
        expandIconPosition='end'
        items={
          roadFaceInfo
            ? renderColapsedItemDoanCat(
              roadFaceInfo,
              setIsModalOpen,
              setActiveModal,
              navigate,
              setRoadFaceInfo,
              roadDistanceInfo?.name || ''
            )
            : roadDistanceInfo
              ? renderColapsedItemDoan(
                roadDistanceInfo,
                setIsModalOpen,
                setActiveModal,
                handleSelectdDoanCat,
                navigate,
                setRoadDistanceInfo,
                roadInfo?.name || ''
              )
              : renderColapsedItemDuong(roadInfo, setIsModalOpen, setActiveModal, handleSelectDoan)
        }
      />
      <DeleteModalConfirm
        name={roadFaceInfo?.name || roadDistanceInfo?.name || roadInfo?.name}
        open={isModalOpen && activeModal == -1}
        onCancel={onCancel}
        onConfirm={() => {
          handleDelete();
        }}
      ></DeleteModalConfirm>
      {isModalOpen && activeModal == 1 && (
        <AddDuong
          title={'Cập nhật đường'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          setValueForm={roadInfo}
        ></AddDuong>
      )}
      {isModalOpen && activeModal == 2 && (
        <AddDoanDuong
          title={'Cập nhật đoạn đường'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          setValueForm={roadDistanceInfo}
        ></AddDoanDuong>
      )}
      {isModalOpen && activeModal == 3 && (
        <AddDoanCat
          title={'Cập nhật đoạn mặt cắt'}
          onCancel={onCancel}
          open={true}
          handleSubmit={handleSubmitForm}
          setValueForm={roadFaceInfo}
        ></AddDoanCat>
      )}
    </div>
  );
};

export default DetailRoad;
