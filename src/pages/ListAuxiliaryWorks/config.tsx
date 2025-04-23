import { AntiCollisionBarrier } from './components/AntiCollisionBarrier';
import { AntiGlare } from './components/AntiGlare';
import { BridgeDeck } from './components/BridgeDeck';
import { ConvexMirror } from './components/ConvexMirror';
import { Culvert } from './components/Culvert';
import { Curb } from './components/Curb';
import { Embankment } from './components/Embankment';
import { ExpansionJoints } from './components/ExpansionJoints';
import { ExtensionPole } from './components/ExtensionPole';
import { Fence } from './components/Fence';
import { GateHouse } from './components/GateHouse';
import { Girder } from './components/Girder';
import { GuardRail } from './components/GuardRail';
import { Hpile } from './components/Hpile';
import { KmColumn } from './components/KmColumn';
import { Light } from './components/Light';
import { Luminescent } from './components/Luminescent';
import { Manhole } from './components/Manhole';
import { MedianStrip } from './components/MedianStrip';
import { PortalFrame } from './components/PortalFrame';
import { Pump } from './components/Pump';
import { Railing } from './components/Railing';
import { ReflectiveMarker } from './components/ReflectiveMarker';
import { ReflectiveStud } from './components/ReflectiveStud';
import { RetainingWall } from './components/RetainingWall';
import { RoadBoundaryMarker } from './components/RoadBoundaryMarker';
import { RoadMarkings } from './components/RoadMarkings';
import { RoadSide } from './components/RoadSide';
import { SideSlope } from './components/SideSlope';
import { Sign } from './components/Sign';
import { SignPost } from './components/SignPost';
import { SoundproofingPanels } from './components/SoundproofingPanels';
import { SpeedBump } from './components/SpeedBump';
import { SteelFrame } from './components/SteelFrame';
import { TrafficCone } from './components/TrafficCone';
import { TrafficIsland } from './components/TrafficIsland';
import { TurningLane } from './components/TurningLane';
import { VentilationFan } from './components/VentilationFan';
import { WaterChannel } from './components/WaterChannel';
import { rulesCoordinatesLineString, rulesCoordinatesPoint, rulesCoordinatesPolygon } from '@/constants/validateCommon';
import { toKebabCase } from '@/utilities/common';

export const MODAL_TYPE = [
  {
    key: toKebabCase('Culvert'),
    component: <Culvert />,
    title: 'cống',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('WaterChannel'),
    component: <WaterChannel />,
    title: 'rãnh nước',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('Manhole'),
    component: <Manhole />,
    title: 'hố ga',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('SignPost'),
    component: <SignPost />,
    title: 'cột biển báo',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('TrafficSign'),
    component: <Sign />,
    title: 'biển báo',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('PortalFrame'),
    component: <PortalFrame />,
    title: 'giá long môn',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('ExtensionPole'),
    component: <ExtensionPole />,
    title: 'cột cần vươn',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('NoiseBarrier'),
    component: <SoundproofingPanels />,
    title: 'tấm chống ồn',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('AntiGlareShield'),
    component: <AntiGlare />,
    title: 'tấm chống chói',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('ReflectiveMarker'),
    component: <ReflectiveMarker />,
    title: 'tiêu phản quang',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('ConvexMirror'),
    component: <ConvexMirror />,
    title: 'gương cầu lồi',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('SpeedBump'),
    component: <SpeedBump />,
    title: 'gồ giảm tốc',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('TrafficCone'),
    component: <TrafficCone />,
    title: 'cọc tiêu',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('Hpile'),
    component: <Hpile />,
    title: 'cọc H',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('AuxiliaryRoadMarking'),
    component: <RoadMarkings />,
    title: 'vạch kẻ đường',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('ReflectiveStud'),
    component: <ReflectiveStud />,
    title: 'đinh phản quang',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('Curb'),
    component: <Curb />,
    title: 'bó vỉa',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('GuardHouse'),
    component: <GateHouse />,
    title: 'nhà gác',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('TrafficIsland'),
    component: <TrafficIsland />,
    title: 'đảo giao thông',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('ExitRamp'),
    component: <TurningLane />,
    title: 'lối rẽ',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('GuardRail'),
    component: <GuardRail />,
    title: 'lan can phòng hộ',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('Fence'),
    component: <Fence />,
    title: 'hàng rào',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('AntiCollisionBarrier'),
    component: <AntiCollisionBarrier />,
    title: 'ụ chống va xô',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('MedianStrip'),
    component: <MedianStrip />,
    title: 'dải phân cách',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('KmColumn'),
    component: <KmColumn />,
    title: 'Cột KM',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('RoadBoundaryMarker'),
    component: <RoadBoundaryMarker />,
    title: 'Mốc lộ giới',
    typeC: rulesCoordinatesPoint
  },
  {
    key: toKebabCase('Embankment'),
    component: <Embankment />,
    title: 'Kè',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('RetainingWall'),
    component: <RetainingWall />,
    title: 'Tường chắn',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('RoadSide'),
    component: <RoadSide />,
    title: 'Lề đường',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('SideSlope'),
    component: <SideSlope />,
    title: 'Taluy',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('BridgeBeam'),
    component: <Girder />,
    title: 'dầm cầu',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('BridgeDeck'),
    component: <BridgeDeck />,
    title: 'bản mặt cầu',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('ExpansionJoint'),
    component: <ExpansionJoints />,
    title: 'khe co giãn',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('VegetationClearing'),
    component: <Luminescent />,
    title: 'phát quang',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('SteelFrame'),
    component: <SteelFrame />,
    title: 'khung thép',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('Handrail'),
    component: <Railing />,
    title: 'lan can',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('Light'),
    component: <Light />,
    title: 'đèn',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('WaterPump'),
    component: <Pump />,
    title: 'máy bơm',
    typeC: rulesCoordinatesPolygon
  },
  {
    key: toKebabCase('VentilationFan'),
    component: <VentilationFan />,
    title: 'quạt thông gió',
    typeC: rulesCoordinatesPolygon
  }
];

export const ColumnCharacteristics: any = [
  {
    label: 'Cột sơn',
    value: 'PAINTED_COLUMN'
  },
  {
    label: 'Cột dán',
    value: 'STICKER_COLUMN'
  },
  {
    label: 'Cột inox',
    value: 'INOX_COLUMN'
  },
  {
    label: 'Khác',
    value: 'OTHER'
  }
];

export const CantileverArm: any = [
  {
    label: 'Vươn sang trái',
    value: 'LEFT'
  },
  {
    label: 'Vươn sang phải',
    value: 'RIGHT'
  },
  {
    label: 'Vươn hai bên',
    value: 'BOTH'
  }
];

export const ReflectiveMarkerActiveField: any = {
  CIRCULAR: [
    {
      label: 'Đường kính(mm)',
      placeholder: 'Nhập đường kính(mm)',
      name: 'diameter'
    }
  ],
  TRIANGULAR: [
    {
      label: 'Kích thước cạnh(mm)',
      placeholder: 'Nhập kích thước cạnh(mm)',
      name: 'edgeSize'
    }
  ],
  RECTANGULAR: [
    {
      label: 'Chiều dài(mm)',
      placeholder: 'Nhập chiều dài(mm)',
      name: 'rectangularLength'
    },
    {
      label: 'Chiều rộng(mm)',
      placeholder: 'Nhập chiều rộng(mm)',
      name: 'rectangularWidth'
    }
  ],
  OTHER: [
    {
      label: 'Tên đối tượng gắn kèm',
      placeholder: 'Nhập tên đối tượng gắn kèm',
      name: 'attachedName'
    }
  ]
};

export const configTypeMarking: any = {
  LONGITUDINAL_SINGLE_LINE: ['lineLength', 'segment'],
  LONGITUDINAL_DOUBLE_LINE: ['segmentLeft', 'segmentRight', 'lengthLeft', 'lengthRight'],
  STOP_LINE: ['lineWidth'],
  WALKING_LINE: ['segmentWalked'],
  SPEED_REDUCTION: ['segment', 'lineWidth'],
  DIAMOND_MARKING: ['frameSize'],
  DIRECTION_ARROW: ['frameSize']
};

export const UsageStatusType: any = [
  {
    value: 'NONE',
    label: 'Không'
  },
  {
    value: 'SHADE_TREE_WITH_BUSH',
    label: 'Cây bóng mát kết hợp cây bụi'
  },
  {
    value: 'BUSH_TREE',
    label: 'Cây bụi'
  },
  {
    value: 'BRICK_PAVING',
    label: 'Lát gạch'
  },
  {
    value: 'CEMENT_CONCRETE',
    label: 'Đổ bê tông xi măng'
  },
  {
    value: 'CONCRETE_POLE_WITH_STEEL_PIPE',
    label: 'Trụ bê tông luồn ống thép'
  },
  {
    value: 'ARROW_ISLAND_PILLAR',
    label: 'Trụ đảo mũi tên'
  },
  {
    value: 'COMPOSITE_RESIN',
    label: 'Nhựa composit'
  },
  {
    value: 'TON_HO_LAN',
    label: 'Tôn hộ lan'
  },
  {
    value: 'CEMENT_CONCRETE_WITH_LIGHT_BARRIER',
    label: 'Bê tông xi măng, bên trên lắp rào chắn sáng'
  },
  {
    value: 'OVERPASS_SIDEWALK',
    label: 'Vỉa cầu vượt'
  },
  {
    value: 'CEMENT_CONCRETE_WITH_STEEL_FENCE',
    label: 'Bê tông xi măng, bên trên lắp hàng rào thép'
  },
  {
    value: 'REINFORCED_CONCRETE',
    label: 'Đổ bên tông xi măng cốt thép'
  },
  {
    value: 'GROWING_GREEN_TREES',
    label: 'Trông cây xanh'
  },
  {
    value: 'CEMENT_CONCRETE_WITH_REFLECTIVE_ARROW',
    label: 'Bê tông xi măng, bên trên lắp mũi tên phản quang'
  }
];

export const GateHouseType: any = [
  {
    value: 'MOBILE',
    label: 'Nhà gác di động'
  },
  {
    value: 'FIXED',
    label: 'Nhà gác cố định'
  }
];

export const TypeSizeCoefficient: any = [
  {
    value: 'D350',
    label: 'D350 (0.5)',
    type: 'D'
  },
  {
    value: 'D525',
    label: 'D525 (0.75)',
    type: 'D'
  },
  {
    value: 'D600',
    label: 'D600 (1)',
    type: 'D'
  },
  {
    value: 'D700',
    label: 'D700 (1)',
    type: 'D'
  },
  {
    value: 'D875',
    label: 'D875 (1.25)',
    type: 'D'
  },
  {
    value: 'D1050',
    label: 'D1050 (1.5)',
    type: 'D'
  },
  {
    value: 'D1260',
    label: 'D1260 (1.8)',
    type: 'D'
  },
  {
    value: 'D1400',
    label: 'D1400 (2)',
    type: 'D'
  },
  {
    value: 'C350',
    label: 'Cạnh350 (0.5)',
    type: 'C'
  },
  {
    value: 'C525',
    label: 'Cạnh525 (0.75)',
    type: 'C'
  },
  {
    value: 'C600',
    label: 'Cạnh600 (1)',
    type: 'C'
  },
  {
    value: 'C700',
    label: 'Cạnh700 (1)',
    type: 'C'
  },
  {
    value: 'C875',
    label: 'Cạnh875 (1.25)',
    type: 'C'
  },
  {
    value: 'C1050',
    label: 'Cạnh1050 (1.5)',
    type: 'C'
  },
  {
    value: 'C1260',
    label: 'Cạnh1260 (1.8)',
    type: 'C'
  },
  {
    value: 'C1400',
    label: 'Cạnh1400 (2)',
    type: 'C'
  }
];

export const TypeObjectSign: any = [
  {
    label: 'Cột biển báo',
    value: 'SIGN_POST'
  },
  {
    label: 'Cầu lớn',
    value: 'BIG_BRIDGE'
  },
  {
    label: 'Cầu khác',
    value: 'OTHER_BRIDGE'
  },
  {
    label: 'Hầm đường bộ',
    value: 'TUNNEL'
  },
  {
    label: 'Cột cần vươn',
    value: 'EXTENSION_POLE'
  },
  {
    label: 'Giá long môn',
    value: 'PORTAL_FRAME'
  }
];

export const BearingPosition: any = [
  {
    label: 'Dầm ngang',
    value: '1'
  },
  {
    label: 'Dầm dọc',
    value: '2'
  },
  {
    label: 'Dầm chủ',
    value: '3'
  }
];
