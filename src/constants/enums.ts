export enum StatusEnums {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Delete = 'DELETED'
}

export enum BankStatusEnums {
  Active = 1,
  Inactive = 0
}

export enum BankAccountReportStatusEnums {
  Pending = 0,
  Approved = 1,
  Rejected = 2
}

export enum NotificationEnums {
  ThongBao = '1',
  CanhBao = '2'
}

export enum NotificationStatusEnums {
  Seen = '3',
  Unseen = '2'
}

export enum NotificationStrategyEnums {
  SEND_ALL = '1',
  ONLY_RECEIVERS = '0'
}

export enum NotificationPriorityEnums {
  HIGH = '1',
  MEDIUM = '0'
}

export enum CollapsedStatusEnums {
  Collapsed = 1,
  Expanded = 0
}

export enum DanhMucEnums {
  RoadType = 'categoryRoadType',
  Area = 'categoryArea',
  RoadRoute = 'categoryRoadRoute',
  RoadLevel = 'categoryRoadLevel',
  RoadStatus = 'categoryRoadStatus',
  RoadRank = 'roadRank',
  TypeCulvert = 'typeCulvert',
  TypeCulvertSpan = 'typeCulvertSPan',
  Rooftop = 'rooftop',
  UpstreamSewer = 'upstreamSewer',
  DownstreamSewer = 'downstreamSewer',
  HeadWall = 'headWall',
  SewerBody = 'sewerBody',
  Manhole = 'manhole',
  SignPost = 'signPost',
  WaterChannel = 'waterChannel',
  StructureChannel = 'structureChannel',
  AntiGlare = 'antiGlare',
  SoundproofingPanels = 'soundproofingPanels',
  ReflectiveMarker = 'reflectiveMarker',
  TrafficCone = 'categoryTrafficCone',
  HPile = 'H-pile-type',
  Curb = 'curb-type',
  TrafficIsland = 'traffic-island-type',
  GuardRail = 'guardrail-type',
  Fence = 'fence-type',
  MedianStrip = 'median-barrier-type',
  GateHouse = 'guard-house-type',
  RoadStructure = 'road-structure',
  KmColumn = 'kilometer-marker-post-type',
  RoadBoundaryMarker = 'road-boundary-marker-type',
  Embankment = 'embankment-type',
  RetainingWall = 'retaining-wall-type',
  RoadSide = 'road-side-status',
  TrafficSign = 'traffic-signs-type',
  SizeConvexMirror = 'convex-mirror-size-type',
  ExpansionJoints = 'expansion-joint-type',
  Luminescent = 'vegetation-clearance-type',
  SteelFrame = 'steel-frame-type',
  Light = 'light-type',
  Pump = 'pump-type',
  VentilationFan = 'fan-type',
  Railing = 'railing-type'
}

export enum StaticConfigEnums {
  Color = 'color',
  PositionType = 'position-type',
  AttachedObject = 'attached-object',
  Shape = 'shape',
  POSITION_LR = 'left-right-type'
}

export enum FileTypeEnums {
  Doc = 'doc',
  Pdf = 'pdf',
  Image = 'img',
  File = 'file',
  Excel = 'xlsx',
  Video = 'video',
  Audio = 'audio'
}

export enum SortOrderEnums {
  LongAscend = 'ascend',
  ShortAscend = 'asc',
  LongDescend = 'descend',
  ShortDescend = 'desc'
}

export enum ActionEnums {
  View = 'view',
  Edit = 'edit',
  Add = 'add'
}

export enum UserStateEnums {
  Active = 'active',
  Inactive = 'inactive'
}

export enum PolicyTypeEnums {
  TermsOfService = 'TERMS_OF_SERVICE',
  PrivacyPolicy = 'PRIVACY_POLICY',
  TermsOfUse = 'TERMS_OF_USE'
}

export enum PolicyStatusEnums {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Deleted = 'DELETED',
  Draft = 'DRAFT'
}

export enum ActionAdministrativeUnitEnums {
  AddProvince = 'addProvince',
  AddWard = 'addWard',
  UpdateProvince = 'updateProvince',
  UpdateWard = 'updateWard'
}

export enum SearchLimitTypeEnums {
  PHONE_NUMBERS = 'phone_numbers',
  BANK_ACCOUNTS = 'bank_accounts',
  HOTLINES = 'hotlines',
  TAX = 'tax',
  PHONE_NUMBERS_AUTO = 'phone_numbers_auto'
}

export enum SpamReportTypeEnums {
  Scam = 'scam',
  Advertising = 'advertising',
  Spam = 'spam'
}

export enum PhoneTypeEnums {
  Personal = 'PERSONAL',
  Business = 'BUSINESS',
  Unknown = 'UNKNOWN',
  Hotline = 'HOTLINES'
}

export enum RoleEnums {
  Admin = 'admin',
  Collaborator = 'collaborator',
  Reader = 'reader',
  Marketing = 'marketing',
  Operator = 'operator'
}
