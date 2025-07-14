import { useEffect, useState } from 'react';
import { CaretDownOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Row, Select, TableColumnsType, Tag, Typography, notification } from 'antd';
import Search from 'antd/es/input/Search';
import DialogQLNganHang from './components/DialogQLNganHang';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import MinioImageFiles from '@/components/Atoms/MinioImageFiles';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { statusOptions } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { QuanLyNganHangApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [params, setParams] = useState<QuanLyNganHangApi.BankParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [banks, setBanks] = useState<QuanLyNganHangApi.Bank[]>([]);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const [dataEdit, setDataEdit] = useState<QuanLyNganHangApi.Bank>();

  const columnConfig: TableColumnsType<QuanLyNganHangApi.Bank> = [
    getColumnIndex(params),
    {
      title: 'Tên ngân hàng',
      dataIndex: 'name',
      render(value, _record) {
        return (
          <TextTooltip>
            <div className='flex items-center gap-2'>
              <MinioImageFiles endPoint={_record.imageUrl} width={36} />
              {value}
            </div>
          </TextTooltip>
        );
      },
      align: 'left'
    },
    {
      title: 'Mã ngân hàng',
      dataIndex: 'code',
      key: 'code',
      render(value, _) {
        return (
          <TextTooltip>
            <Tag className='bg-white'>{value}</Tag>
          </TextTooltip>
        );
      },
      align: 'center',
      width: '150px'
    },
    {
      title: 'Mã SWIFT',
      dataIndex: 'swiftCode',
      key: 'swiftCode',
      render(value, _) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'center',
      width: '170px'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render(value, record) {
        return (
          <Select
            className='min-w-[155px]'
            options={statusOptions}
            defaultValue={value}
            allowClear={false}
            suffixIcon={<CaretDownOutlined />}
            onChange={() => updateStatusBank(record.id)}
          />
        );
      },
      align: 'center',
      width: '250px'
    },
    {
      title: 'Thao tác',
      key: 'action',
      render(_, record) {
        return TableAction({
          onViewDetail: () => {
            handleOpenDialogView(record);
          },
          onEdit: () => {
            handleOpenDialogEdit(record);
          },
          onDelete: () => {
            handleDeleteBank(record.id);
          }
        });
      },
      align: 'center',
      width: '200px'
    }
  ];

  const handleOpenDialogAdd = () => {
    setOpenDialog(true);
    setAction(ActionEnums.Add);
  };

  const handleOpenDialogEdit = (data: QuanLyNganHangApi.Bank) => {
    setOpenDialog(true);
    setAction(ActionEnums.Edit);
    setDataEdit(data);
  };

  const handleOpenDialogView = (data: QuanLyNganHangApi.Bank) => {
    setOpenDialog(true);
    setAction(ActionEnums.View);
    setDataEdit(data);
  };

  const handleSearch = (data: string) => {
    setParams({ ...params, keyword: data });
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDataEdit(undefined);
  };

  const handleSuccess = (message: string) => {
    fetchBanks();
    handleCloseDialog();
    notification.success({
      message: message
    });
  };

  async function fetchBanks() {
    try {
      setLoading(true);
      const res = await QuanLyNganHangApi.getBanks(params);
      if (res.data) {
        setBanks(res.data.content);
        setTotal(res.data.total);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteBank(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyNganHangApi.deleteBank(id);
      if (res.data) {
        fetchBanks();
        notification.success({
          message: 'Xóa ngân hàng thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function updateStatusBank(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyNganHangApi.patchBank(id);
      if (res.data) {
        fetchBanks();
        notification.success({
          message: 'Cập nhật trạng thái ngân hàng thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBanks();
  }, [params]);

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <div className='flex justify-between items-center mx-3 mt-3'>
          <div className='flex flex-col'>
            <Typography.Text className='text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'>
              Quản lý danh sách ngân hàng
            </Typography.Text>
            <Typography.Text className='text-gray-500'>Quản lý thông tin các ngân hàng liên kết</Typography.Text>
          </div>
          <Button type='primary' icon={<PlusOutlined />} onClick={handleOpenDialogAdd}>
            Thêm ngân hàng
          </Button>
        </div>
        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search placeholder='Nhập từ khóa tìm kiếm...' onSearch={handleSearch} />
          </Col>
        </Row>
        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={banks}
            columns={columnConfig as TableColumnsType<any>}
            pagination={{
              current: params.page,
              pageSize: params.size,
              total: total,
              onChange(page, size) {
                setParams({ ...params, page, size });
              }
            }}
          />
        </div>
      </div>

      <DialogQLNganHang
        open={openDialog}
        close={handleCloseDialog}
        action={action}
        data={dataEdit}
        onSuccess={handleSuccess}
      />
    </Container>
  );
};

export default index;
