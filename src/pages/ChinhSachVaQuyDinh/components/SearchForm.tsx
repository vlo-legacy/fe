import Search from 'antd/es/input/Search';
import { SearchFormsProps } from '../type';
import { Button } from '@/components/Atoms';

const SearchForm: React.FC<SearchFormsProps> = ({ onSearch, onAdd }) => {
  return (
    <div className='flex flex-row p-2 justify-between'>
      <div className='w-1/3'>
        <Search placeholder='Tìm kiếm tên chính sách...' onSearch={onSearch} />
      </div>

      <Button htmlType='button' type='primary' onClick={onAdd}>
        Thêm mới
      </Button>
    </div>
  );
};

export default SearchForm;
