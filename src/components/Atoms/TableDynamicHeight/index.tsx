import { useEffect, useRef, useState } from 'react';
import { Table, TableProps } from 'antd';
import './index.less';
import { PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/utilities/pagination';

export default function TableDynamicHeight({
  columns,
  dataSource,
  loading,
  pagination,
  onChange,
  ...rest
}: TableProps) {
  // Ref để lấy chiều cao của parent element
  const tableContainerRef = useRef(null);
  const [tableHeight, setTableHeight] = useState(500);

  // Tính toán chiều cao động
  useEffect(() => {
    const updateTableHeight = () => {
      if (tableContainerRef.current) {
        // Lấy chiều cao của parent element
        const parentHeight = (tableContainerRef.current as HTMLTableElement)?.offsetHeight;
        // Trừ đi khoảng không gian cho pagination (khoảng 64px, tùy thuộc vào thiết kế)
        const paginationHeight = 35;
        const tHeadHeight = 60;
        setTableHeight(parentHeight - tHeadHeight - paginationHeight);
      }
    };

    // Cập nhật chiều cao khi component mount hoặc resize
    updateTableHeight();
    window.addEventListener('resize', updateTableHeight);

    // Cleanup
    return () => window.removeEventListener('resize', updateTableHeight);
  }, []);

  const handlerChangePagination = (page: number, size: number) => {
    if (pagination && pagination.onChange) {
      if (size !== pagination.pageSize) {
        pagination.onChange(0, size);
      } else {
        pagination.onChange(page - 1, size);
      }
    }
  };

  return (
    <div className='gt-dynamic-height-table h-full overflow-auto box-border' ref={tableContainerRef}>
      <Table
        rowKey='id'
        size='small'
        columns={columns}
        bordered
        dataSource={dataSource}
        loading={loading}
        pagination={
          pagination && {
            pageSizeOptions: PAGE_SIZE_OPTIONS,
            showSizeChanger: true,
            defaultPageSize: PAGE_SIZE,
            showTotal: (total) => (
              <span style={{ fontSize: '13px' }}>
                Tổng số: <span className='font-medium'>{total}</span>
              </span>
            ),
            ...pagination,
            current: (pagination.current || 0) + 1,
            onChange: handlerChangePagination
          }
        }
        onChange={onChange}
        scroll={{ x: '100%', y: tableHeight }}
        {...rest}
      />
    </div>
  );
}
