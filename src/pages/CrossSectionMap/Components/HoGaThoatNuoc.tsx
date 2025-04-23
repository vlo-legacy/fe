
import { Group, Path, Rect } from 'react-konva';

const HoGaThoatNuoc = (props: any) => {
  const xPosition =
    props.vi_tri == 1 ? props.khoang_cach_mep_duong : props.duong.rong * 10 - props.khoang_cach_mep_duong - 20;
  return <Group key={props.key} x={xPosition} y={props.khoang_cach_km0}>
    <Rect width={20} height={20} stroke="black" strokeWidth={1} fill="transparent" />
    <Path
      data="M 10 0 A 10 10 0 1 1 9.9 0 Z"
      fill="black"
      x={0}
      y={0}
    />
  </Group>

};

export default HoGaThoatNuoc;