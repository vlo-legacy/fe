import Search from 'antd/es/input/Search';
import { SearchFormsProps } from '../type';

const SearchForm: React.FC<SearchFormsProps> = ({ onSearch }) => {
  return (
    <div className='flex flex-row p-2 justify-between'>
      <div className='w-1/3'>
        <Search placeholder='Tìm kiếm tên chính sách...' onSearch={onSearch} />
      </div>
    </div>
  );
};

export default SearchForm;
