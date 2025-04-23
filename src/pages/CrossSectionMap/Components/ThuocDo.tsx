import { Group, Line, Text } from 'react-konva';

const ThuocDo = ({ doDai }: any) => {
  return (
    <Group x={-50} y={0} rotation={90}>
      {[...Array(Math.ceil(doDai))].map((_, i) => (
        <Line key={i} points={[i * 10, 0, i * 10, i % 10 === 0 ? 15 : 5]} stroke='red' strokeWidth={1} />
      ))}
      {[...Array(Math.ceil(doDai / 10))].map((_, i) => (
        <Text key={i} x={i * 100 - 5} y={20} text={`${i * 100}`} fontSize={12} fill='black' />
      ))}
    </Group>
  );
};

export default ThuocDo;
