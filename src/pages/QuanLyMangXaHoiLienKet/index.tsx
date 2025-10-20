import { useEffect, useState } from 'react';
import { CaretDownOutlined, FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { useMutation, useQuery } from '@apollo/client/react';
import { Col, Row, Select, TableColumnsType, notification } from 'antd';
import Search from 'antd/es/input/Search';
import DialogQLMangXaHoi from './components/DialogQLMangXaHoi';
import { SocialMediaLinks } from './type';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import MinioImageFiles from '@/components/Atoms/MinioImageFiles';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { usePermissionCheck } from '@/hooks';
import { QuanLyMangXaHoiApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const GET_SOCIAL_MEDIAL_LINKS = gql`
  query SocialMediaLinks($page: Int, $pageSize: Int) {
    socialMediaLinksFiltered(pagination: { page: $page, pageSize: $pageSize }) {
      socialMediaLinks {
        id
        name
        code
        status
        description
        iconURL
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

const CHANGE_STATUS_MEDIA_LINK = gql`
  mutation ChangeSocialMediaLinkStatus($id: ID!) {
    changeSocialMediaLinkStatus(id: $id)
  }
`;

const DELETE_SOCIAL_MEDIA_LINK = gql`
  mutation DeleteSocialMediaLink($id: ID!) {
    deleteSocialMediaLink(id: $id)
  }
`;

const index = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [params, setParams] = useState<QuanLyMangXaHoiApi.SocialMediaLinkParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [socialMediaLinks, setSocialMediaLinks] = useState<QuanLyMangXaHoiApi.SocialMediaLink[]>([]);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const [dataEdit, setDataEdit] = useState<QuanLyMangXaHoiApi.SocialMediaLink>();
  const { EDIT } = usePermissionCheck();

  const {
    data: socialMediaLinksData,
    loading: apolloLoading,
    error,
    refetch
  } = useQuery<SocialMediaLinks>(GET_SOCIAL_MEDIAL_LINKS, {
    variables: {
      page: params.page,
      pageSize: params.size
    },
    context: { clientName: 'userGraph' }
  });

  const [deleteSocialMediaLink, { error: deleteError, loading: deleteLoading, data: deleteData }] = useMutation(
    DELETE_SOCIAL_MEDIA_LINK,
    {
      context: { clientName: 'userGraph' }
    }
  );

  const [
    changeStatusSocialMediaLink,
    { error: changeStatusError, loading: changeStatusLoading, data: changeStatusData }
  ] = useMutation(CHANGE_STATUS_MEDIA_LINK, {
    context: { clientName: 'userGraph' }
  });

  useEffect(() => {
    if (error) {
      notification.error({
        message: 'Lỗi khi tải danh sách mạng xã hội liên kết',
        description: error?.message
      });
    }
  }, [error]);

  useEffect(() => {
    if (!apolloLoading && socialMediaLinksData) {
      setSocialMediaLinks(socialMediaLinksData.socialMediaLinksFiltered.socialMediaLinks);
      setTotal(socialMediaLinksData.socialMediaLinksFiltered.pageInfo.total);
    }
  }, [socialMediaLinksData, apolloLoading]);

  useEffect(() => {
    if (deleteError) {
      notification.error({
        message: 'Lỗi khi xóa mạng xã hội liên kết',
        description: deleteError?.message
      });
    }
  }, [deleteError, deleteLoading]);

  useEffect(() => {
    if (changeStatusError) {
      notification.error({
        message: 'Lỗi khi cập nhật trạng thái mạng xã hội liên kết',
        description: changeStatusError?.message
      });
    }
  }, [changeStatusError, changeStatusLoading]);

  useEffect(() => {
    if (deleteData && deleteData) {
      notification.success({
        message: 'Xóa mạng xã hội liên kết thành công'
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
        message: 'Cập nhật trạng thái mạng xã hội liên kết thành công'
      });

      refetch({
        page: 0,
        size: PAGE_SIZE
      });
    }
  }, [changeStatusData]);

  const columnConfig: TableColumnsType<QuanLyMangXaHoiApi.SocialMediaLink> = [
    getColumnIndex(params),
    {
      title: 'Tên mạng xã hội',
      dataIndex: 'name',
      render(value, _record) {
        return (
          <TextTooltip>
            <div className='flex items-center gap-2'>
              <MinioImageFiles endPoint={_record.iconUrl} width={32} />
              {value}
            </div>
          </TextTooltip>
        );
      },
      align: 'left'
    },
    {
      title: 'Mã mạng xã hội',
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
            onChange={() => (EDIT ? updateStatusSocialMediaLink(record.id) : null)}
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
              handleDeleteSocialMediaLink(record.id);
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

  const handleOpenDialogEdit = (data: QuanLyMangXaHoiApi.SocialMediaLink) => {
    setOpenDialog(true);
    setAction(ActionEnums.Edit);
    setDataEdit(data);
  };

  const handleOpenDialogView = (data: QuanLyMangXaHoiApi.SocialMediaLink) => {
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

  function handleDeleteSocialMediaLink(id: string) {
    deleteSocialMediaLink({
      variables: {
        id: id
      }
    });
  }

  async function updateStatusSocialMediaLink(id: string) {
    changeStatusSocialMediaLink({
      variables: {
        id: id
      }
    });
  }

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Quản lý mạng xã hội liên kết'
          description='Quản lý thông tin các mạng xã hội liên kết'
          extra={
            <Button type='primary' icon={<PlusOutlined />} onClick={handleOpenDialogAdd} permissionKey={BUTTON_KEY.ADD}>
              Thêm mạng xã hội
            </Button>
          }
          style={{ marginBottom: 0 }}
        />

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search placeholder='Nhập từ khóa tìm kiếm...' onSearch={handleSearch} />
          </Col>
        </Row>
        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={socialMediaLinks}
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

      <DialogQLMangXaHoi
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
