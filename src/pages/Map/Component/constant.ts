export function mapZoom(zoom: number) {
  switch (zoom) {
    case 13:
      return 10;
    case 14:
      return 8;
    case 15:
      return 5;
    case 16:
      return 4;
    case 17:
      return 3;
    case 18:
      return 2;
    case 19:
      return 1;
    case 20:
      return 1;
    default:
      return 12;
  }
};
export function getColorByType(type: string) {
  switch (type) {
    case 'BIG_BRIDGE':
      return 'pink';
    case 'OTHER_BRIDGE':
      return 'lightblue';
    case 'ROAD_TUNNEL':
      return 'gray';
    case 'LEVEL_CROSSING':
      return 'orange';
    case 'ROAD':
      return 'green';
    default:
      return 'black';
  }
}
