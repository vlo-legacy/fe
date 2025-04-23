import { Group, Path, Rect } from 'react-konva';

const LoiRe = (props: any) => {
  const { rong_loi_re, chieu_dai, mau = '#707070', duong } = props;
  const xPosition = props.vi_tri == 1 ? props.chieu_dai : duong.rong * 10 + props.chieu_dai; // Lối rẽ ở mép phải đường chính
  const startY = props.vi_tri == 1 ? -props.khoang_cach_km0 : props.khoang_cach_km0;
  const pathData = `M ${xPosition * 1.1},${startY + rong_loi_re / 2}
  C ${xPosition - chieu_dai},${startY + rong_loi_re / 2} ${xPosition - chieu_dai},${startY + rong_loi_re} ${xPosition - chieu_dai},${startY + rong_loi_re}
  L ${xPosition - chieu_dai},${startY - rong_loi_re}
  C ${xPosition - chieu_dai},${startY - rong_loi_re} ${xPosition - chieu_dai},${startY - rong_loi_re / 2} ${xPosition * 1.1},${startY - rong_loi_re / 2}
  Z`;
  return <Path data={pathData} fill={mau} strokeWidth={1} />;

};

export default LoiRe;