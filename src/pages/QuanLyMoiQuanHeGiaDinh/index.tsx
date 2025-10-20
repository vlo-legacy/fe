import { useEffect, useState } from 'react';
import { CaretDownOutlined, FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { useMutation, useQuery } from '@apollo/client/react';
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

interface FamilyRelationshipConnection {
  familyRelationshipsFiltered: {
    familyRelationships: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship[];
    pageInfo: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
  };
}

const GET_FAMILY_RELATIONSHIPS = gql`
  query FamilyRelationships($page: Int, $pageSize: Int) {
    familyRelationshipsFiltered(pagination: { page: $page, pageSize: $pageSize }) {
      familyRelationships {
        id
        name
        status
        description
        createdAt
        updatedAt
      }
      pageInfo {
        page
        pageSize
        total
        totalPages
      }
    }
  }
`;

const CHANGE_STATUS_FAMILY_RELATIONSHIP = gql`
  mutation ChangeFamilyRelationshipStatus($id: ID!) {
    changeFamilyRelationshipStatus(id: $id)
  }
`;

const DELETE_FAMILY_RELATIONSHIP = gql`
  mutation DeleteFamilyRelationship($id: ID!) {
    deleteFamilyRelationship(id: $id)
  }
`;

const index = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [params, setParams] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationshipParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [total, setTotal] = useState(0);
  const [relationships, setRelationships] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship[]>([]);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const [dataEdit, setDataEdit] = useState<QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship>();
  const { EDIT } = usePermissionCheck();

  const {
    data: familyRelationshipsData,
    loading: apolloLoading,
    error,
    refetch
  } = useQuery<FamilyRelationshipConnection>(GET_FAMILY_RELATIONSHIPS, {
    variables: {
      page: params.page,
      pageSize: params.size
    },
    context: { clientName: 'userGraph' }
  });

  const [deleteFamilyRelationship, { error: deleteError, loading: deleteLoading, data: deleteData }] = useMutation(
    DELETE_FAMILY_RELATIONSHIP,
    {
      context: { clientName: 'userGraph' }
    }
  );

  const [
    changeStatusFamilyRelationship,
    { error: changeStatusError, loading: changeStatusLoading, data: changeStatusData }
  ] = useMutation(CHANGE_STATUS_FAMILY_RELATIONSHIP, {
    context: { clientName: 'userGraph' }
  });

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
    refetch({
      page: 0,
      size: PAGE_SIZE
    });
    handleCloseDialog();
    notification.success({
      message: message
    });
  };

  function handleDeleteFamilyRelationship(id: string) {
    deleteFamilyRelationship({
      variables: {
        id: id
      }
    });
  }

  function updateStatusFamilyRelationship(id: string) {
    changeStatusFamilyRelationship({
      variables: {
        id: id
      }
    });
  }

  useEffect(() => {
    if (error) {
      notification.error({
        message: 'Lỗi khi tải danh sách mối quan hệ gia đình',
        description: error?.message
      });
    }
  }, [error]);

  useEffect(() => {
    if (!apolloLoading && familyRelationshipsData) {
      setRelationships(familyRelationshipsData.familyRelationshipsFiltered.familyRelationships);
      setTotal(familyRelationshipsData.familyRelationshipsFiltered.pageInfo.total);
    }
  }, [familyRelationshipsData, apolloLoading]);

  useEffect(() => {
    if (deleteError) {
      notification.error({
        message: 'Lỗi khi xóa mối quan hệ gia đình',
        description: deleteError?.message
      });
    }
  }, [deleteError]);

  useEffect(() => {
    if (changeStatusError) {
      notification.error({
        message: 'Lỗi khi cập nhật trạng thái mối quan hệ gia đình',
        description: changeStatusError?.message
      });
    }
  }, [changeStatusError]);

  useEffect(() => {
    if (deleteData) {
      notification.success({
        message: 'Xóa mối quan hệ gia đình thành công'
      });
      refetch({
        page: 0,
        size: PAGE_SIZE
      });
    }
  }, [deleteData]);

  useEffect(() => {
    if (changeStatusData) {
      notification.success({
        message: 'Cập nhật trạng thái mối quan hệ gia đình thành công'
      });
      refetch({
        page: 0,
        size: PAGE_SIZE
      });
    }
  }, [changeStatusData]);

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
            loading={apolloLoading || deleteLoading || changeStatusLoading}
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
