import { useEffect, useState } from 'react';
import { CaretDownOutlined, FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Row, Select, TableColumnsType, notification } from 'antd';
import Search from 'antd/es/input/Search';
import DialogQLMoiQuanHe from './components/DialogQLMoiQuanHe';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { usePermissionCheck } from '@/hooks';
import { QuanLyMoiQuanHeGiaDinhApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [params, setParams] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationshipParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [relationships, setRelationships] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship[]>([]);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const [dataEdit, setDataEdit] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship>();
  const { EDIT } = usePermissionCheck();

  const columnConfig: TableColumnsType<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship> = [
    getColumnIndex(params),
    {
      title: 'Tên mối quan hệ',
      dataIndex: 'name',
      render(value, _record) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'left'
    },
    {
      title: 'Mã mối quan hệ',
      dataIndex: 'code',
      render(value, _) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'center',
      width: '150px'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      render(value, _) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'left'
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
            disabled={!EDIT}
            suffixIcon={<CaretDownOutlined />}
            onChange={() => (EDIT ? updateStatusFamilyRelationship(record.id) : null)}
          />
        );
      },
      align: 'center',
      width: '250px',
      filterDropdown: () => (
        <Select
          className='min-w-[155px] m-2'
          options={statusOptions}
          placeholder='Lọc trạng thái'
          allowClear
          onChange={(value) => setParams({ ...params, status: value as StatusEnums })}
        />
      ),
      filteredValue: params.status ? [params.status] : null,
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Thao tác',
      key: 'action',
      render(_, record) {
        return (
          <TableAction
            onViewDetail={() => {
              handleOpenDialogView(record);
            }}
            onEdit={() => {
              handleOpenDialogEdit(record);
            }}
            onDelete={() => {
              handleDeleteFamilyRelationship(record.id);
            }}
          />
        );
      },
      align: 'center',
      width: '200px'
    }
  ];

  const handleOpenDialogAdd = () => {
    setOpenDialog(true);
    setAction(ActionEnums.Add);
  };

  const handleOpenDialogEdit = (data: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship) => {
    setOpenDialog(true);
    setAction(ActionEnums.Edit);
    setDataEdit(data);
  };

  const handleOpenDialogView = (data: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship) => {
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
    fetchFamilyRelationships();
    handleCloseDialog();
    notification.success({
      message: message
    });
  };

  async function fetchFamilyRelationships() {
    try {
      setLoading(true);
      const res = await QuanLyMoiQuanHeGiaDinhApi.filterFamilyRelationships(params);
      if (res.data) {
        setRelationships(res.data.content);
        setTotal(res.data.total);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteFamilyRelationship(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyMoiQuanHeGiaDinhApi.deleteFamilyRelationship(id);
      if (res.data) {
        fetchFamilyRelationships();
        notification.success({
          message: 'Xóa mối quan hệ gia đình thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function updateStatusFamilyRelationship(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyMoiQuanHeGiaDinhApi.patchFamilyRelationship(id);
      if (res.data) {
        fetchFamilyRelationships();
        notification.success({
          message: 'Cập nhật trạng thái mối quan hệ gia đình thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFamilyRelationships();
  }, [params]);

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Quản lý mối quan hệ gia đình'
          description='Quản lý thông tin các mối quan hệ gia đình'
          extra={
            <Button type='primary' icon={<PlusOutlined />} onClick={handleOpenDialogAdd} permissionKey={BUTTON_KEY.ADD}>
              Thêm mối quan hệ
            </Button>
          }
        />

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search placeholder='Nhập từ khóa tìm kiếm...' onSearch={handleSearch} />
          </Col>
        </Row>
        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={relationships}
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

      <DialogQLMoiQuanHe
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
