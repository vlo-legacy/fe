import { SearchOutlined } from '@ant-design/icons';
import { Input as AntInput, Select as AntSelect } from 'antd';

interface AdministrativeUnitSearchBarProps {
  searchText: string;
  setSearchText: (val: string) => void;
  searchLevel: 1 | 2;
  setSearchLevel: (val: 1 | 2) => void;
}

const AdministrativeUnitSearchBar = ({
  searchText,
  setSearchText,
  searchLevel,
  setSearchLevel
}: AdministrativeUnitSearchBarProps) => (
  <div className='flex items-center gap-2 mb-4 mx-10'>
    <AntInput
      allowClear
      prefix={<SearchOutlined />}
      placeholder='Tìm kiếm theo tên hoặc mã...'
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{ width: 350 }}
    />
    <AntSelect
      value={searchLevel}
      onChange={setSearchLevel}
      style={{ width: 150 }}
      options={[
        { label: 'Tỉnh/Thành phố', value: 1 },
        { label: 'Xã/Phường', value: 2 }
      ]}
    />
  </div>
);

export default AdministrativeUnitSearchBar;
