import { useState } from 'react';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { List, message } from 'antd';
import { Button, Drawer, Modal } from '@/components/Atoms';
import AuxiliaryWorks from '@/pages/ListAuxiliaryWorks';
import { LevelCrossingsApi, Map, RoadCutFaceApi, RoadRouteApi, RoadStageApi, TypeRoadTunnelApi } from '@/service/API';

export const ListItemMap: React.FC<any> = ({ dataSource, height = 'auto', isView = false, data }) => {
  const [selected, setSelected] = useState<any>('');
  const [open, setOpen] = useState<boolean>(false);
  const maxHeight = dataSource.length < 6 ? 'auto' : height;
  const handleOpenListDetail = (item: any) => {
    setOpen(true);
    setSelected(item);
  };
  const onCancel = () => {
    setOpen(false);
  };
  return (
    <div>
      <List
        style={{
          height: maxHeight
        }}
        dataSource={dataSource}
        renderItem={(item: any) => (
          <List.Item style={{ display: 'flex' }}>
            {isView ? (
              <>
                <span style={{ width: '50%' }}>
                  <div>{item.typeAuName}</div>
                  <div>( Số lượng: {item.numberOfAu} )</div>
                </span>
                <a style={{ width: '50%' }} onClick={() => handleOpenListDetail(item)}>
                  Xem chi tiết
                </a>
              </>
            ) : (
              <>
                <span style={{ width: '50%' }}>{item.typeAuName}:</span>
                <span style={{ width: '50%' }}>{item.numberOfAu}</span>
              </>
            )}
          </List.Item>
        )}
      />
      <Drawer open={open} title={`Danh sách chi tiết ${selected.typeAuName}`} onClose={onCancel}>
        <AuxiliaryWorks
          propsSelected={{
            id: data?.id,
            name: data?.name,
            ...data,
            ...selected
          }}
        />
      </Drawer>
    </div>
  );
};
export const renderColapsedItemDuong = (
  roadInfo: any,
  setIsModalOpen: (open: boolean) => void,
  setActiveModal: (active: number) => void,
  handleSelectdDoan: (selected: string) => void
) => {
  return [
    {
      key: '1',
      label: 'Xếp loại đường',
      children: (
        <>
          <ListItemMap
            dataSource={[
              { typeAuName: 'Tuyến đường', numberOfAu: roadInfo?.name || '' },
              { typeAuName: 'Loại tuyến đường', numberOfAu: roadInfo?.roadTypeName || '' },
              { typeAuName: 'Chiều dài (m)', numberOfAu: roadInfo?.roadLong || '' }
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
      label: 'Danh sách đoạn đường',
      hidden: roadInfo?.listDetailRoad?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap
            dataSource={
              roadInfo?.listDetailRoad.map((e: any, index: number) => ({
                typeAuName: `Đoạn ${index + 1}`,
                numberOfAu: <a onClick={() => handleSelectdDoan(e.id)}>{e.name}</a>
              })) || []
            }
          />
        </>
      )
    },
    {
      key: '3',
      label: 'Công trình phụ trợ',
      hidden: roadInfo?.listCTPT?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap isView dataSource={roadInfo?.listCTPT || []} data={roadInfo} />
        </>
      )
    },
    {
      key: '4',
      label: 'Cầu, hầm, giao cắt',
      hidden: roadInfo?.listCauHam?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap isView dataSource={roadInfo?.listCauHam || []} data={roadInfo} />
        </>
      )
    }
  ];
};
export const renderColapsedItemDoan = (
  roadInfo: any,
  setIsModalOpen: (open: boolean) => void,
  setActiveModal: (active: number) => void,
  handleSelectdDoanCat: (selected: string) => void,
  navigate: (url: string) => void,
  setRoadInfo: any,
  nameRoad?: string
) => {
  return [
    {
      key: '1',
      label: 'Thông tin đoạn đường theo địa phận',
      children: (
        <>
          <ListItemMap
            dataSource={[
              {
                typeAuName: 'Tuyến đường',
                numberOfAu: <a onClick={() => setRoadInfo('')}>{nameRoad || ''}</a>
              },
              { typeAuName: 'Đoạn đường', numberOfAu: roadInfo?.name || '' },
              { typeAuName: 'Địa phận', numberOfAu: roadInfo?.areaName || '' },
              { typeAuName: 'Chiều dài (m)', numberOfAu: roadInfo?.longs || '' },
              {
                typeAuName: 'Tổ chức giao thông',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              },
              {
                typeAuName: 'Hồ sơ hoàn công',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              },
              {
                typeAuName: 'Văn bản pháp lý',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              },
              {
                typeAuName: 'Yếu tố hình học',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              },
              {
                typeAuName: 'Sửa chữa mặt đường',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              }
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
                setActiveModal(2);
              }}
              icon={<EditOutlined />}
            />
          </div>
        </>
      )
    },
    {
      key: '2',
      label: 'Danh sách đoạn đường',
      // hidden: roadInfo?.listDetailRoad?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap
            dataSource={
              roadInfo?.listDetailRoad.map((e: any, index: number) => ({
                typeAuName: `Đoạn mặt cắt ${index + 1}`,
                numberOfAu: <a onClick={() => handleSelectdDoanCat(e.id)}>{e.name}</a>
              })) || []
            }
            height='400px'
          />
        </>
      )
    },
    {
      key: '3',
      label: 'Công trình phụ trợ',
      // hidden: roadInfo?.listCTPT?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap dataSource={roadInfo?.listCTPT || []} />
        </>
      )
    },
    {
      key: '4',
      label: 'Cầu, hầm, giao cắt',
      // hidden: roadInfo?.listCauHam?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap dataSource={roadInfo?.listCauHam || []} />
        </>
      )
    }
  ];
};
export const renderColapsedItemDoanCat = (
  roadInfo: any,
  setIsModalOpen: (open: boolean) => void,
  setActiveModal: (active: number) => void,
  navigate: (url: string) => void,
  setRoadFaceInfo: any,
  nameRoadDistance?: string
) => {
  return [
    {
      key: '1',
      label: 'Thông tin đoạn mặt cắt',
      children: (
        <>
          <ListItemMap
            dataSource={[
              {
                typeAuName: 'Đoạn đường',
                numberOfAu: <a onClick={() => setRoadFaceInfo('')}>{nameRoadDistance}</a>
              },
              { typeAuName: 'Tên đoạn mặt cắt', numberOfAu: roadInfo?.name || '' },
              { typeAuName: 'Chiều dài (m)', numberOfAu: roadInfo?.longs || '' },
              { typeAuName: 'Chiều rộng mặt cắt', numberOfAu: roadInfo?.width || '' },
              {
                typeAuName: 'Sửa chữa mặt đường',
                numberOfAu: <a onClick={() => navigate('1')}>Xem chi tiết</a>
              }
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
      key: '3',
      label: 'Công trình phụ trợ',
      // hidden: roadInfo?.listCTPT?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap isView dataSource={roadInfo?.listCTPT || []} />
        </>
      )
    },
    {
      key: '4',
      label: 'Cầu, hầm, giao cắt',
      // hidden: roadInfo?.listCauHam?.length != 0 ? false : true,
      children: (
        <>
          <ListItemMap isView dataSource={roadInfo?.listCauHam || []} />
        </>
      )
    }
  ];
};

export const getDetailMapItem = async (type: string, id: string, setObjectInformation: any) => {
  try {
    const [road, detailCTPT, detailRoad] = await Promise.all(switchApi(type, id));
    if (road?.error || detailCTPT?.error || detailRoad?.error) {
      message.error(road.error || detailCTPT.error || detailRoad?.error);
    }
    const data = {
      ...road?.data,
      listCTPT: detailCTPT?.data?.filter((e: { groupCode: string }) => e.groupCode == 'auxiliary-type') || [],
      listCauHam: detailCTPT?.data?.filter((e: { groupCode: string }) => e.groupCode == 'object-type') || [],
      listDetailRoad: detailRoad?.data?.content || [],
      objectType: type
    };
    // setObjectInformation((preStates: any) => ({
    //   ...preStates,
    //   [type]: data
    // }));
    setObjectInformation(data);
  } catch (err) {
    console.log(err);
  }
};

const switchApi = (type: string, id: string) => {
  const newType = type.toLowerCase().replace(/_/g, '');
  switch (newType) {
    case 'road':
      return [
        RoadRouteApi.getDetail(id),
        Map.getDetailCTPT({
          id: id,
          type: 'ROAD_ROUTE'
        }),
        RoadStageApi.getList({ routeId: id, page: 0, size: 1000 })
      ];
    case 'roaddistance':
      return [
        RoadStageApi.getDetail(id),
        Map.getDetailCTPT({
          id: id,
          type: type
        }),
        RoadCutFaceApi.getList({ routeId: id, page: 0, size: 1000 })
      ];
    case 'roadtunnel':
      return [
        TypeRoadTunnelApi.getDetailRoadTunnel(id),
        Map.getDetailCTPT({
          id: id,
          type: type
        })
      ];
    case 'levelcrossing':
      return [
        LevelCrossingsApi.getDetailLevelCrossing(id),
        Map.getDetailCTPT({
          id: id,
          type: type
        })
      ];
    default:
      break;
  }
  return [];
};
