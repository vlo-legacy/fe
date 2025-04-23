import React, { useEffect, useState } from 'react';
import { message } from 'antd';
import TabPane from 'antd/es/tabs/TabPane';
import axios from 'axios';
import { LineString, MultiLineString } from 'geojson';
import L from 'leaflet';
import 'leaflet-fullscreen';
import 'leaflet-fullscreen/dist/leaflet.fullscreen.css';
import 'leaflet/dist/leaflet.css';
import 'mapbox-gl-leaflet';
import { useNavigate } from 'react-router-dom';
import ButtonLayer from './Component/ButtonLayer';
import { getDetailMapItem, getDetailRoad } from './Component/Common';
import DetaiLevelCrossings from './Component/DetaiLevelCrossings';
import DetailIntersection from './Component/DetailIntersection';
import DetailRoad from './Component/DetailRoad';
import MapLayerSidebar from './Component/MapLayerSidebar';
import RoadTunnelMap from './Component/RoadTunnelMap';
import { getColorByType, mapZoom } from './Component/constant';
import './index.less';
import { Button } from '@/components/Atoms';
import Tabs from '@/components/Atoms/Tabs';
import { useAppDispatch } from '@/hooks';
import AddDuongNgang from '@/pages/Category/Intersection/LevelCrossings/components/AddNew';
import { configPublicURL } from '@/service';
import { LevelCrossingsApi } from '@/service/API';
import { getListSearch } from '@/service/API/Map';
import { startAuthLoading, stopAuthLoading } from '@/store/slices/loading';
import { convertLatLngArray } from '@/utilities/common';

const pinLocationIcon = L.icon({
  iconUrl: `${configPublicURL}/img/pin_location.svg`,
  iconSize: [20, 30],
  iconAnchor: [10, 20]
});
let tempLine: L.Polyline<LineString | MultiLineString, any>; // line duong chua chon
let tempLabel: L.Marker<any>; // label khoang cach
let newLineSelect: any[]; // line duong da chon
let localPosition: L.Layer; // local di chuyen
const MapComponent: React.FC = () => {
  const [map, setMap] = useState<L.Map | null>(null);
  const [type, setType] = useState<number>(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [points, setPoints] = useState<L.LatLng[]>([]);
  const [polylines, setPolylines] = useState<L.Polyline[]>([]);
  const [totalDistance, setTotalDistance] = useState(0);
  // const [tempDistanceLabel, setTempDistanceLabel] = useState<L.Marker | null>(null);
  const [typeSearch, setTypeSearch] = useState<number>(1);
  const [coordinates, setCoordinates] = useState<number[][]>([]);
  const [activeTab, setActiveTab] = useState('map');
  const [objectInformation, setObjectInformation] = useState<any>();
  const [objectInformationType, setObjectInformationType] = useState<any>();
  const [checkedKeys, setCheckedKeys] = useState(['ROAD_ROUTE', 'ROAD_DISTANCES', 'ROAD_FACE']);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleClickObject = (type: any) => {
    setObjectInformationType(type);
    setActiveTab('info');
  };
  // THêm tạm nút giao
  const intersectionLatLng: L.LatLngExpression = [21.026, 105.8522];
  useEffect(() => {
    // const newMap = L.map('map').setView([21.030664, 105.852302], 15);
    const haNoiBounds: L.LatLngBoundsExpression = [
      [20.8, 105.4], // Southwest corner (góc Tây Nam)
      [21.4, 106.1] // Northeast corner (góc Đông Bắc)
    ];

    const newMap = L.map('map', {
      center: [21.030664, 105.852302],
      zoom: 15,
      minZoom: 13,
      maxZoom: 20,
      maxBounds: haNoiBounds,
      maxBoundsViscosity: 1.0 // Đảm bảo người dùng bị giữ lại trong giới hạn
    });
    setMap(newMap);

    const baseMaps = {
      'Bản đồ Street': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }),
      'Bản đồ Wikimedia': L.tileLayer('https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png', {
        attribution: '&copy; Wikimedia Maps'
      }),
      'Bản đồ giao thông': L.tileLayer('http://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        attribution: '&copy; OpenTopoMap'
      }),
      'Bản đồ vệ tinh': L.tileLayer('http://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
        attribution: '&copy; OpenTopoMap'
      }),
      'Không nền': L.layerGroup(),
      'bitecco.com.vn': (L as any).mapboxGL({ style: `${configPublicURL}/json/capxa/style.json` })
    };
    baseMaps['bitecco.com.vn'].addTo(newMap);

    L.control.layers(baseMaps).addTo(newMap);

    newMap.addControl(new L.Control.Fullscreen());

    return () => {
      newMap.remove();
    };
  }, []);

  const startMeasuring = (value: number) => {
    setOpenDialog(false);
    setType(value);
    setPoints([]);
    setPolylines([]);
    setTotalDistance(0);
  };

  const selectPosition = (value: number) => {
    setOpenDialog(false);
    setType(value);
  };

  const handleLeftClick = (event: L.LeafletMouseEvent) => {
    const newPoint = event.latlng;
    if (type === 1 || type === 2) {
      const newPoints = [...points, newPoint];
      setPoints(newPoints);
      setCoordinates(convertLatLngArray(newPoints));

      if (newPoints.length > 1) {
        const segmentDistance = newPoints[newPoints.length - 2].distanceTo(newPoint);
        setTotalDistance(totalDistance + segmentDistance);

        const newPolyline = L.polyline([newPoints[newPoints.length - 2], newPoint], {
          color: 'red',
          weight: 3
        }).addTo(map!);
        newLineSelect = [...polylines, newPolyline];
        setPolylines([...polylines, newPolyline]);
      }
    }
    if (type === 3) {
      setCoordinates(convertLatLngArray([newPoint]));
    }
  };

  const handleRightClick = () => {
    if (!map) return;
    if (type === 1 || type === 2) {
      if (tempLine) map.removeLayer(tempLine);
      if (newLineSelect) newLineSelect.map((e) => map.removeLayer(e));
      if (tempLabel) map.removeLayer(tempLabel);
      setPoints([]);
      setPolylines([]);
      // setTempPolyline(null);
      // setTempDistanceLabel(null);
      setTotalDistance(0);
    }
    if (type === 3) {
      if (localPosition) map.removeLayer(localPosition);
      localPosition.remove();
    }
  };

  const handleDoubleClick = () => {
    if (type) {
      setOpenDialog(true);
    }
    if (tempLabel) {
      tempLabel.remove();
    }
  };

  const handleMouseMove = (event: L.LeafletMouseEvent) => {
    const movingPoint = event.latlng;
    if (type === 1 || type === 2 || type === 6) {
      if (tempLine) tempLine.remove();
      if (tempLabel) tempLabel.remove();
      const newTempPolyline = L.polyline([points[points.length - 1], movingPoint], {
        color: 'blue',
        weight: 2,
        dashArray: '5,5'
      }).addTo(map!);
      tempLine = newTempPolyline;

      const segmentDistance = points[points.length - 1].distanceTo(movingPoint);
      const newTotalDistance = totalDistance + segmentDistance;

      const tempText = L.marker(movingPoint, {
        icon: L.divIcon({
          className: 'distance-label',
          html: ` <div style="margin: -5px 0 0 20px">
                  <div style="white-space: nowrap;">
                    ${newTotalDistance.toFixed(2)} m
                  </div>
                  <div style="white-space: nowrap;">
                    Click đúp để lưu lại
                  </div>
                </div>`
        })
      }).addTo(map!);
      tempLabel = tempText;
    }
    if (type === 3 || type === 4 || type === 5) {
      if (localPosition) localPosition.remove();
      const tempLocal = L.marker(movingPoint, {
        icon: pinLocationIcon
      }).addTo(map!);
      localPosition = tempLocal;
    }
  };

  const handleFullscreenChange = () => {
    if (map && map.isFullscreen()) {
      document.body.classList.add('map-fullscreen');
    } else {
      document.body.classList.remove('map-fullscreen');
    }
  };
  const handleSubmitForm = (value: any) => {
    handleRightClick();
    submitData(value, type);
    setType(0);
  };
  const submitData = async (value: any, type: any) => {
    if (type === 2) {
      try {
        if (value.id !== undefined) {
          const res = await LevelCrossingsApi.updateLevelCrossing(value);
          if (res) message.success('Cập nhật thành công');
        } else {
          const res = await LevelCrossingsApi.createLevelCrossing(value);
          if (res) message.success('Thêm mới thành công');
        }
      } catch (error: any) {
        value.id
          ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
          : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
      } finally {
        setOpenDialog(false);
      }
    }
  };
  const onCancel = () => {
    setOpenDialog(false);
    setType(0);
    handleRightClick();
  };
  const handleAddData = async (center: L.LatLng, zoom: number) => {
    try {
      dispatch(startAuthLoading());
      const res = await getListSearch({
        latitude: center.lat,
        longitude: center.lng,
        radius: mapZoom(zoom),
        // radius: 10000,
        type: checkedKeys
      });
      if (res.data) {
        res.data.forEach((structure: any) => {
          if (!structure) return;
          const polygon = L.polygon(structure?.coordinates, {
            color: getColorByType(structure?.structureType),
            weight: 5,
            fillOpacity: 0.5
          });

          // polygon.bindTooltip(`${structure.name}`, {
          //   permanent: false,
          //   direction: 'top'
          // });
          polygon.on('click', async () => {
            setActiveTab('info');
            dispatch(startAuthLoading());
            await getDetailMapItem(structure.structureType, structure.id, setObjectInformation);
            handleClickObject(structure.structureType);
            dispatch(stopAuthLoading());
          });
          if (map) polygon.addTo(map);
        });
      }
      dispatch(stopAuthLoading());
    } catch (error) {
      dispatch(stopAuthLoading());
    } finally {
      dispatch(stopAuthLoading());
    }
  };

  const handleMoveEnd = async () => {
    if (!map) return;
    const center = map.getCenter();
    const zoom = map.getZoom();
    handleAddData(center, zoom);
  };
  useEffect(() => {
    if (!map) return;
    map.doubleClickZoom.disable();
    map.on('fullscreenchange', handleFullscreenChange);
    map.on('mousemove', handleMouseMove);
    map.on('click', handleLeftClick);
    map.on('contextmenu', handleRightClick);
    map.on('dblclick', handleDoubleClick);
    map.on('moveend', handleMoveEnd);
    return () => {
      map.off('fullscreenchange', handleFullscreenChange);
      map.off('mousemove', handleMouseMove);
      map.off('click', handleLeftClick);
      map.off('contextmenu', handleRightClick);
      map.off('dblclick', handleDoubleClick);
      map.off('moveend', handleMoveEnd);
    };
  }, [map, type, points, polylines, totalDistance, checkedKeys]);
  useEffect(() => {
    if (!map) return;
    const center = map.getCenter();
    const zoom = map.getZoom();
    handleAddData(center, zoom);
  }, [map]);

  return (
    <div className='map'>
      <div className='sider-bar-map'>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab='Lớp bản đồ' key='map'>
            <MapLayerSidebar checkedKeys={checkedKeys} setCheckedKeys={setCheckedKeys} />
          </TabPane>
          {objectInformationType && (
            <TabPane tab='Thông tin' key='info'>
              <div className='w-full bg-map-transparent'>
                <Button
                  className='w-[300px] rounded-0 bg-map-transparent'
                  onClick={() => navigate('/texture/cross-section-map')}
                >
                  Bình đồ duỗi phẳng
                </Button>
                {objectInformationType == 'ROAD' && (
                  <DetailRoad roadInfo={objectInformation} setRoadInfo={setObjectInformation} />
                )}
                {objectInformationType == 2 && (
                  <DetailIntersection intersectionInfo={objectInformation} setIntersectionInfo={setObjectInformation} />
                )}
                {objectInformationType == 'LEVEL_CROSSING' && (
                  <DetaiLevelCrossings
                    levelCrossingInfo={objectInformation}
                    setLevelCrossingInfo={setObjectInformation}
                  />
                )}
                {objectInformationType == 'ROAD_TUNNEL' && (
                  <RoadTunnelMap tunnelInfo={objectInformation} setTunnelInfo={setObjectInformation} />
                )}
              </div>
            </TabPane>
          )}
        </Tabs>
      </div>

      <div id='map' style={{ height: 'calc(100vh - 74px)', width: '100%' }}>
        <ButtonLayer
          startMeasuring={startMeasuring}
          selectPosition={selectPosition}
          setTypeSearch={setTypeSearch}
          setType={setType}
        ></ButtonLayer>
      </div>

      <AddDuongNgang
        title={'Thêm mới đường ngang (giao cắt đường sắt)'}
        onCancel={onCancel}
        open={openDialog && type === 2}
        handleSubmit={handleSubmitForm}
        typeAction={'add'}
        setValueForm={{ coordinates: JSON.stringify(coordinates) }}
      />
    </div>
  );
};

export default MapComponent;
