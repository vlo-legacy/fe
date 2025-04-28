import { lazy } from 'react';
import { BookOutlined } from '@ant-design/icons';
import { MenuItem } from '@/layout/SiderBar/types';

export const componentMap: { [x: string]: any } = {
  Dashboard: lazy(() => import('../pages/Dashboard')),
  ChinhSachVaQuyDinh: lazy(() => import('../pages/ChinhSachVaQuyDinh')),
  QuanLyTaiKhoan: lazy(() => import('../pages/QuanLyTaiKhoan')),
  // MarkerPile: lazy(() => import('../pages/Category/AuxiliaryWorks/MarkerPile')),
  // Sign: lazy(() => import('../pages/Category/AuxiliaryWorks/Sign')),
  // ConvexMirrorSize: lazy(() => import('../pages/Category/AuxiliaryWorks/ConvexMirrorSize')),
  // AreaCategory: lazy(() => import('../pages/Category/AreaCategory')),
  // HPile: lazy(() => import('../pages/Category/AuxiliaryWorks/HPile')),
  // KMColumn: lazy(() => import('../pages/Category/AuxiliaryWorks/KMColumn')),
  // BoundaryMarkerPost: lazy(() => import('../pages/Category/AuxiliaryWorks/BoundaryMarkerPost')),
  // RoadMarkings: lazy(() => import('../pages/Category/AuxiliaryWorks/RoadMarkings')),
  // TypeRoadMarkings: lazy(() => import('../pages/Category/AuxiliaryWorks/TypeRoadMarkings')),
  // OrgManagement: lazy(() => import('../pages/Organization')),
  // TrafficBump: lazy(() => import('../pages/Category/AuxiliaryWorks/TrafficBump')),
  // SmallBridge: lazy(() => import('../pages/Category/RoadBridge/SmallBridge')),
  // TypeRoadTunnel: lazy(() => import('../pages/Category/RoadBridge/TypeRoadTunnel')),
  // RoadStatusCategory: lazy(() => import('../pages/Category/RoadStatusCategory')),
  // CategoryCommon: lazy(() => import('../pages/Category/Common')),
  // RoadRoute: lazy(() => import('../pages/Road/RoadRoute')),
  // RoadStage: lazy(() => import('../pages/Road/RoadStage')),
  // RoadCutFace: lazy(() => import('../pages/Road/RoadCutFace')),
  // CrossSectionMap: lazy(() => import('../pages/CrossSectionMap')),
  // BigBridge: lazy(() => import('../pages/Category/RoadBridge/BigBridge')),
  // OtherBridge: lazy(() => import('../pages/Category/RoadBridge/OtherBridge')),
  // TrafficIntersection: lazy(() => import('../pages/Category/Intersection/TrafficIntersection')),
  // LevelCrossings: lazy(() => import('../pages/Category/Intersection/LevelCrossings')),
  // ListAuxiliaryWorks: lazy(() => import('../pages/ListAuxiliaryWorks')),
  // ConfigDynamicField: lazy(() => import('../pages/ConfigDynamicField')),
  // Map: lazy(() => import('../pages/Map')),
  // Connections: lazy(() => import('../pages/Category/Intersection/Connections'))
};

export const mainMenu: MenuItem[] = [
  { key: '/dashboard', icon: <BookOutlined />, label: 'Dashboard', component: componentMap.Dashboard }
];

export const bottomMenu: MenuItem[] = [
  {
    key: '/log',
    icon: <BookOutlined />,
    label: 'Log hệ thống'
    // component: lazy(() => import('../pages/Dashboard'))
  }
];
