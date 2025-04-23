import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, MenuOutlined } from '@ant-design/icons';
import { Dropdown, Row, Space, TableColumnsType } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddModal } from './components/AddModal';
import { RoadMarkingsColumn } from './types';
import { Button, Container, FlexTable, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { RoadMarkingsOptionType } from '@/constants/common';
import { PAGE_SIZE } from '@/utilities/pagination';

export default function RoadMarkings() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [query, setQuery] = useState<Param.PageParams>({
    page: 1,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Model.BasicDataTable>({
    total: 0,
    content: [{ key: '123', type: 'Vạch 1', name: 'vạch 2', description: 'Vạch 3' }]
  });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  useEffect(() => {
    fetchDanhSach();
  }, [query]);
  async function fetchDanhSach() {
    try {
      setLoading(true);
      // const res = await TraCuuTongHopAPI.getDanhSachHoSoTheoConNguoi(id, params);
      // setDanhSachHoSo(res.data.content);
      // setTotal(res.data.totalElements);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const items = [
    { key: '1', label: 'Cập nhật' },
    { key: '2', label: 'Xóa' }
  ];

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    if (e.key == '2') {
      setOpenDeleteDialog(true);
    } else {
      setOpenAddModal(true);
    }
  };
  const menuProps = {
    items,
    onClick: handleMenuClick
  };
  const columns: TableColumnsType<RoadMarkingsColumn> = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Phân loại',
      dataIndex: 'type',
      align: 'center',
      width: '25%'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      width: '25%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'center',
      width: '25%'
    },
    // {
    //   title: 'Tùy chọn',
    //   key: 'actions',
    //   align: 'center',
    //   width: '10%',
    //   render: () => (
    //     <div className='flex justify-center'>
    //       <Space>
    //         <Button icon={<EditOutlined />} onClick={() => setOpenAddModal(true)}></Button>
    //         <Button icon={<DeleteOutlined />} onClick={() => setOpenDeleteDialog(true)}></Button>
    //       </Space>
    //     </div>
    //   )
    // }
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];
  const handleChangeType = (value: string) => {
    console.log(value);
  };
  const onSaveModal = () => {};
  return (
    <Container>
      <div className='flex flex-col h-full p-2'>
        <Row gutter={[8, 8]} className='flex justify-between'>
          <div className='w-[300px]'>
            <Select
              width='100%'
              label='Phân loại'
              name='type'
              options={RoadMarkingsOptionType}
              onChange={handleChangeType}
            />
          </div>
          <Button htmlType='button' type='primary' className='m-2' onClick={() => setOpenAddModal(true)}>
            Thêm mới
          </Button>
        </Row>
        <FlexTable
          rowKey={(record, index) => `${record.id}${index}`}
          dataSource={data.content}
          columns={columns}
          pagination={{
            total: data.total,
            current: query.page,
            pageSize: query.size,
            onChange(page, size) {
              setQuery((prevValue) => ({ ...prevValue, page, size }));
            }
          }}
          loading={loading}
        />
        <AddModal title='Thêm mới' open={openAddModal} onCancel={() => setOpenAddModal(false)} onSave={onSaveModal} />
        <DeleteModalConfirm
          open={openDeleteDialog}
          onCancel={() => setOpenDeleteDialog(false)}
          onConfirm={() => setOpenDeleteDialog(false)}
        ></DeleteModalConfirm>
      </div>
    </Container>
  );
}
