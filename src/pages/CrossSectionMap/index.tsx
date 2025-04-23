import { useRef, useState } from 'react';
import { Group, Image, Layer, Line, Rect, Stage } from 'react-konva';
import useImage from 'use-image';
import HoGaThoatNuoc from './Components/HoGaThoatNuoc';
import LoiRe from './Components/LoiRe';
import ThuocDo from './Components/ThuocDo';
import { bien_bao, duong, ho_ga_tn, loi_re, vach_di_bo, vach_dung_xe, vach_giam_toc, vach_ke_duong } from './config';
import { Container } from '@/components/Atoms';

const RoadCanvas = () => {
  const canvasHeight = 600;
  const canvasWidth = window.innerWidth - 300;
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: canvasWidth / 2, y: canvasHeight / 2 });
  const stageRef = useRef(null);

  const handleWheel = (e) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    const pointer = stage.getPointerPosition();
    const scaleBy = 1.1;

    const oldScale = scale;
    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;
    if (newScale < 0.5 || newScale > 3) return;

    const mousePointTo = {
      x: (pointer.x - position.x) / oldScale,
      y: (pointer.y - position.y) / oldScale
    };

    setScale(newScale);
    setPosition({
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale
    });
  };
  const handleDragMove = (e) => {
    const node = e.target;
    const newX = Math.max(Math.min(node.x(), canvasWidth / 2), -canvasWidth / 2);
    const newY = Math.max(Math.min(node.y(), canvasHeight / 2), -canvasHeight / 2);
    node.position({ x: newX, y: newY });
  };

  const [hoveredId, setHoveredId] = useState<number>();

  return (
    <Container>
      <Stage ref={stageRef} width={canvasWidth} height={canvasHeight} onWheel={handleWheel}>
        <Layer>
          <Group
            x={100}
            y={canvasHeight / 2}
            scaleX={scale}
            scaleY={scale}
            rotation={-90}
            draggable
            onDragMove={handleDragMove}
          >
            <Rect
              key={duong.id}
              x={0}
              y={duong.khoang_cach}
              width={duong.rong * 10}
              height={duong.dai * 10}
              fill='#848484'
              stroke='#848484'
              strokeWidth={1}
            />

            {/* Vạch kẻ đường nét đứt */}
            {/* Công thức tính: duong.rong * 5 là tâm đường. */}
            {/* {[...Array(Math.ceil((duong.dai * 10) / (vach_ke_duong.dai + vach_ke_duong.khoang_cach)))].map((_, i) => (
            <Line
              key={i}
              points={[
                duong.rong * 5, // 0 là mép đường, duong.rong * 5 là tâm đường
                i * (vach_ke_duong.dai + vach_ke_duong.khoang_cach),
                duong.rong * 5,
                i * (vach_ke_duong.dai + vach_ke_duong.khoang_cach) + vach_ke_duong.dai
              ]}
              stroke={vach_ke_duong.mau_vk}
              strokeWidth={vach_ke_duong.rong}
              lineCap='round'
            />
          ))} */}
            {/* v2 - dưới vạch đi bộ */}
            {[...Array(Math.floor((duong.dai * 10) / (vach_ke_duong.dai + vach_ke_duong.khoang_cach) - 1))].map(
              (_, i) => (
                <Line
                  key={i}
                  points={[
                    duong.rong * 5, // 0 là mép đường, duong.rong * 5 là tâm đường
                    i * (vach_ke_duong.dai + vach_ke_duong.khoang_cach) + vach_dung_xe[0].khoang_cach_km0 + 2,
                    duong.rong * 5,
                    i * (vach_ke_duong.dai + vach_ke_duong.khoang_cach) +
                    vach_ke_duong.dai +
                    vach_dung_xe[0].khoang_cach_km0
                  ]}
                  stroke={vach_ke_duong.mau_vk}
                  strokeWidth={vach_ke_duong.rong}
                  lineCap='round'
                />
              )
            )}

            {/* Vạch đi bộ */}
            {vach_di_bo.map((vach, index) => {
              const so_vs = vach.full
                ? Math.floor((duong.rong * 10) / (vach.rong_vs + vach.khoang_cach_vs)) * 10
                : vach.so_vach_son;

              // Tính tổng chiều rộng của cụm vạch (bao gồm cả khoảng cách)
              // const totalWidth = so_vs * vach.rong_vs + (so_vs - 1) * vach.khoang_cach_vs;
              const totalWidth = so_vs * (vach.rong_vs + vach.khoang_cach_vs);

              return (
                <Group
                  key={index}
                  onMouseEnter={() => setHoveredId(vach.id)}
                  onMouseLeave={() => setHoveredId(0)}
                  onClick={() => alert(`Bạn đã click vào vạch đi bộ ${index}`)}
                >
                  {/* Sự kiện hover */}
                  <Rect
                    x={0}
                    y={vach.khoang_cach_km0}
                    width={totalWidth / 10}
                    height={vach.dai_vs / 10}
                    fill='transparent'
                  />

                  {/* Vạch */}
                  {[...Array(so_vs)].map((_, i) => (
                    <Rect
                      key={`${index}-${i}`}
                      x={(i * (vach.rong_vs + vach.khoang_cach_vs)) / 10}
                      y={vach.khoang_cach_km0}
                      width={vach.rong_vs / 10}
                      height={vach.dai_vs / 10}
                      fill={hoveredId === vach.id ? 'red' : vach.mau_vs} // Đổi màu khi hover
                    />
                  ))}
                </Group>
              );
            })}

            {/* Biển báo */}
            {bien_bao.map((bien) => {
              const [image] = useImage(bien.url);
              const xPosition =
                bien.vi_tri == 1 ? 0 : bien.vi_tri == 3 ? duong.rong * 10 + bien.height : duong.rong * 5;
              return (
                image && (
                  <Image
                    key={bien.id}
                    image={image}
                    rotation={90}
                    x={xPosition} // Căn mép đường - lấy tâm là 0 - dưới - phải
                    y={bien.khoang_cach_km0}
                    width={bien.width}
                    height={bien.height}
                  />
                )
              );
            })}
            {/* Vạch giảm tốc */}
            {vach_giam_toc.map((vach, i) => {
              const startX = vach.vi_tri === 1 ? 0 : duong.rong * 5;
              const width = vach.full ? duong.rong * 10 : duong.rong * 5;
              const totalHeight = vach.so_vach_son * vach.rong_vs + (vach.so_vach_son - 1) * vach.khoang_cach_vs;
              const startY = duong.khoang_cach + vach.khoang_cach_km0;

              return (
                <Group
                  key={`speedbump-${i}`}
                  onMouseEnter={() => setHoveredId(vach.id)}
                  onMouseLeave={() => setHoveredId(0)}
                  onClick={() => alert(`Bạn đã click vào vạch giảm tốc ${i}`)}
                >
                  {/* Sự kiện hover */}
                  <Rect x={startX} y={startY} width={width} height={totalHeight / 10} fill='transparent' />

                  {[...Array(vach.so_vach_son)].map((_, j) => {
                    const yPosition = startY + (j * (vach.rong_vs + vach.khoang_cach_vs)) / 10;

                    return (
                      <Rect
                        key={`${i}-${j}`}
                        x={startX}
                        y={yPosition}
                        width={width}
                        height={vach.rong_vs / 10}
                        fill={hoveredId === vach.id ? 'red' : vach.mau_vs}
                      />
                    );
                  })}
                </Group>
              );
            })}

            {/*  Vạch dừng xe */}
            {vach_dung_xe.map((vach, i) => {
              const xPosition = vach.vi_tri == 1 ? 0 : duong.rong * 5;
              return (
                <Rect
                  key={i}
                  x={xPosition}
                  y={vach.khoang_cach_km0} // Căn trước vạch người đi bộ
                  width={duong.rong * 5} // Full bề rộng đường
                  height={vach.rong_vs / 10}
                  fill={vach.mau_vs}
                />
              );
            })}
            {/* Lối rẽ */}
            {loi_re.map((loire, index) => {
              const rotation = loire.vi_tri == 1 ? 180 : 0;
              return (
                <Group rotation={rotation}>
                  <LoiRe key={index} duong={duong} {...loire} />
                </Group>
              );
            })}
            {ho_ga_tn.map((hoGa, index) => {
              return <HoGaThoatNuoc key={index} duong={duong} {...hoGa} />;
            })}

            {/* Thước đo mét */}
            <ThuocDo doDai={duong.dai} />
          </Group>
        </Layer>
      </Stage>
    </Container>
  );
};

export default RoadCanvas;
