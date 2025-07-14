import { useEffect, useState } from 'react';
import { CaretDownOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Row, Select, TableColumnsType, Tag, Typography, notification } from 'antd';
import Search from 'antd/es/input/Search';
import DialogQLQuocGia from './components/DialogQLQuocGia';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import MinioImageFiles from '@/components/Atoms/MinioImageFiles';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { statusOptions } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { QuanLyQuocGiaApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [params, setParams] = useState<QuanLyQuocGiaApi.CountryParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [countries, setCountries] = useState<QuanLyQuocGiaApi.Country[]>([]);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const [dataEdit, setDataEdit] = useState<QuanLyQuocGiaApi.Country>();

  const columnConfig: TableColumnsType<QuanLyQuocGiaApi.Country> = [
    getColumnIndex(params),
    {
      title: 'Tên quốc gia',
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
      title: 'Mã quốc gia',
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
      title: 'Mã điện thoại',
      dataIndex: 'phoneCode',
      key: 'phoneCode',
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
            onChange={() => updateStatusCountry(record.id)}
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
            handleDeleteCountry(record.id);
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

  const handleOpenDialogEdit = (data: QuanLyQuocGiaApi.Country) => {
    setOpenDialog(true);
    setAction(ActionEnums.Edit);
    setDataEdit(data);
  };

  const handleOpenDialogView = (data: QuanLyQuocGiaApi.Country) => {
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
    fetchCountries();
    handleCloseDialog();
    notification.success({
      message: message
    });
  };

  async function fetchCountries() {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.getCountries(params);
      if (res.data) {
        setCountries(res.data.content);
        setTotal(res.data.total);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteCountry(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.deleteCountry(id);
      if (res.data) {
        fetchCountries();
        notification.success({
          message: 'Xóa quốc gia thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function updateStatusCountry(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.patchCountry(id);
      if (res.data) {
        fetchCountries();
        notification.success({
          message: 'Cập nhật trạng thái quốc gia thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCountries();
  }, [params]);

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <div className='flex justify-between items-center mx-3 mt-3'>
          <div className='flex flex-col'>
            <Typography.Text className='text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'>
              Quản lý danh sách quốc gia
            </Typography.Text>
            <Typography.Text className='text-gray-500'>Quản lý thông tin các quốc gia</Typography.Text>
          </div>
          <Button type='primary' icon={<PlusOutlined />} onClick={handleOpenDialogAdd}>
            Thêm quốc gia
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
            dataSource={countries}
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

      <DialogQLQuocGia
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
