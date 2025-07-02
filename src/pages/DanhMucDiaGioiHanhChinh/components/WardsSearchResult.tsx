import { InfoCircleOutlined } from '@ant-design/icons';
import { Badge, Spin, Tooltip } from 'antd';
import { TableAction } from '@/components/Atoms';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

interface WardsSearchResultProps {
  wards: QuanLyDiaGioiHanhChinhApi.WardRes[];
  loading: boolean;
  provinces: QuanLyDiaGioiHanhChinhApi.ProvinceRes[];
  onEdit: (ward: QuanLyDiaGioiHanhChinhApi.WardRes) => void;
  onDelete: (ward: QuanLyDiaGioiHanhChinhApi.WardRes) => void;
}

const WardsSearchResult = ({ wards, loading, provinces, onEdit, onDelete }: WardsSearchResultProps) => (
  <div className='flex-1 overflow-auto space-y-2 px-10 pb-3'>
    {loading ? (
      <div className='flex justify-center py-8'>
        <Spin />
      </div>
    ) : (
      wards.map((ward) => {
        const province = provinces.find((p) => p.code === ward.provinceCode);
        return (
          <div
            key={ward.id}
            style={{ borderBottom: '1px solid #E0E0E0' }}
            className='flex items-center justify-between px-4 py-2 pl-10 ml-8 hover:bg-gray-50'
          >
            <div>
              <div className='font-medium'>
                {ward.name}
                {ward.note && (
                  <Tooltip title={ward.note} placement='top' className='ml-2'>
                    <InfoCircleOutlined className='w-3 h-3 text-blue-500 cursor-help flex-shrink-0' />
                  </Tooltip>
                )}
              </div>
              <div className='text-sm text-gray-500'>Mã: {ward.code}</div>
              <div className='text-xs text-gray-400'>Thuộc: {province ? province.name : ward.provinceCode}</div>
            </div>
            <div className='flex items-center gap-2'>
              <Badge
                color={ward.status === 'ACTIVE' ? 'green' : 'red'}
                text={ward.status === 'ACTIVE' ? 'Hoạt động' : 'Không hoạt động'}
              />
              <TableAction onEdit={() => onEdit(ward)} onDelete={() => onDelete(ward)} />
            </div>
          </div>
        );
      })
    )}
  </div>
);

export default WardsSearchResult;
