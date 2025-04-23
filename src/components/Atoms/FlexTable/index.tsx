import React, { useMemo } from 'react';
import { Table as AntTable, Tooltip } from 'antd';
import classNames from 'classnames';
import './index.less';
import { TableProps } from './type';
import { PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/utilities/pagination';
import { getTableSort, getTableSortIcon } from '@/utilities/table';

export const FlexTable: React.FC<TableProps> = ({ className, onChange, columns, pagination, height, ...rest }) => {
  const currentColumns: any = useMemo(() => {
    return columns?.map((item: any) => {
      let columnWidth = item.width;
      if (item.dataIndex === 'stt' || item.dataIndex === 'key') {
        columnWidth = item.width || 60;
      } else if (item.title === 'Tùy chọn' || item.key === 'actions') {
        columnWidth = item.width || 100;
      }

      // Chỉ thêm Tooltip nếu column có showTooltip = true
      const renderContent = (text: any, record: any) => {
        const content = item.render ? item.render(text, record) : text;
        const cellContent = (
          <div
            style={{
              textAlign: item.align,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {content}
          </div>
        );

        return item.showTooltip ? (
          <Tooltip title={typeof text === 'object' ? JSON.stringify(text) : String(text)}>{cellContent}</Tooltip>
        ) : (
          cellContent
        );
      };

      return {
        ...item,
        width: columnWidth,
        align: 'center',
        ellipsis: true,
        sorter: item.sorter ? item.sorter : undefined,
        sortIcon: getTableSortIcon,
        title: (
          <Tooltip title={item.title}>
            <span>{item.title}</span>
          </Tooltip>
        ),
        render: renderContent
      };
    });
  }, [columns]);

  const rowClassName = (record: any, index: number) => (index % 2 === 0 ? 'even-row' : 'odd-row');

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
    <div className='flex-1 overflow-auto' style={{ maxHeight: height || 'auto' }}>
      <AntTable
        className={classNames('gt-flex-table', className)}
        rowClassName={rowClassName}
        rowKey='id'
        size='small'
        bordered
        sticky
        scroll={{ y: `calc(${height} - 75px)` || '500px', x: 'max-content' }}
        onChange={(paging, filters, sorts, extra) => {
          const convertedSorts = getTableSort(sorts);
          onChange && onChange(paging, filters, { origin: sorts, converted: convertedSorts }, extra);
        }}
        columns={currentColumns}
        {...rest}
        pagination={
          pagination && {
            pageSizeOptions: PAGE_SIZE_OPTIONS,
            showSizeChanger: true,
            defaultPageSize: PAGE_SIZE,
            showTotal: (total) => <span style={{ fontSize: '13px' }}>Tổng số: {total}</span>,
            ...pagination,
            current: (pagination.current || 0) + 1,
            onChange: handlerChangePagination
          }
        }
      />
    </div>
  );
};
