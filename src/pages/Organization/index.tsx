import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, FileAddOutlined } from '@ant-design/icons';
import { Col, Row, Space, message } from 'antd';
import { DetailOrgModal } from './components/Detail';
import { actionCode, isSave } from './config';
import { Button, Container, FlexTable } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { CategoryAreaApi, OrganizationApi } from '@/service/API';

export default function OrgManagement() {
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [data, setData] = useState<any>();
  const [areaOptions, setAreaOptions] = useState<any>([]);
  const [detailData, setDetailData] = useState<any>();
  const [allData, setAllData] = useState<any>();

  const initDetail = {
    id: null,
    name: null,
    areas: [],
    startDate: null,
    description: null,
    parentId: null
  };

  useEffect(() => {
    fetchTree();
    fetchAreas();
    fetchAll();
  }, []);

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setData(res?.data);
    } catch (error) {
      setData([]);
    }
  };

  const fetchAll = async () => {
    try {
      const res = await OrganizationApi.search({});
      const content = res?.data?.content;
      if (content) {
        setAllData(content?.map((e: any) => ({ value: e?.id, label: e?.name })));
      }
    } catch (error) {
      setAllData([]);
    }
  };

  const fetchAreas = async () => {
    try {
      const res = await CategoryAreaApi.getCategoryOptions({ page: 0, size: 1000 });
      const content = res?.data?.content;
      if (content) {
        setAreaOptions(content);
      }
    } catch (error) {
      setAreaOptions([]);
    }
  };

  const handleSubmit = async (body: any) => {
    try {
      setLoading(true);
      let action = 'Thêm mới';
      if (body?.id) {
        action = 'Chỉnh sửa';
        await OrganizationApi.update(body);
      } else {
        await OrganizationApi.create(body);
      }
      message.success(action + ' thành công!');
      fetchTree();
      setShowAdd(false);
      setLoading(false);
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error('Thao tác thất bại');
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      if (detailData?.id > 0) {
        await OrganizationApi.deleteOne(detailData?.id);
      }
      setOpenDeleteDialog(false);
      fetchTree();
      message.success('Xóa thành công');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error('Xóa thất bại');
      setLoading(false);
    }
  };

  const handleCancelDetete = () => {
    setDetailData({});
    setOpenDeleteDialog(false);
  };

  const setAction = async (act: string, data: any) => {
    try {
      let _detail;
      if (isSave(act)) {
        const resDetail = await OrganizationApi.detail(data?.id);
        if (resDetail?.data) {
          _detail = resDetail?.data;
        }
      } else {
        _detail = data;
      }
      if (actionCode.CREATE === act) {
        setDetailData({ ...initDetail, parentId: data?.id });
        setShowAdd(true);
      } else if (actionCode.DELETE === act) {
        setDetailData({ ...data });
        setOpenDeleteDialog(true);
      } else {
        setDetailData({
          ..._detail,
          parentId: data?.parent?.id,
          subordinateId: data?.subordinate?.id
        });
        setShowAdd(true);
      }
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error('Lấy thông tin tổ chức thất bại: ' + error?.response?.data?.errorDetail);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await OrganizationApi.exportExcel({});
      message.success('Tải về danh sách tổ chức thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const swapOptions = (data: any, disableValues?: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children, disableValues) : undefined,
      ...(disableValues?.includes(item.id) && { disabled: true })
    }));
  };

  const columns: any[] = [
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '40%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'left',
      width: '50%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '90px',
      render: (data: any) => (
        <div className='flex justify-center'>
          <Space>
            <Button
              permissionKey={BUTTON_KEY.ADD}
              icon={<FileAddOutlined />}
              onClick={() => setAction(actionCode.CREATE, data)}
            ></Button>
            <Button
              permissionKey={BUTTON_KEY.EDIT}
              icon={<EditOutlined />}
              onClick={() => setAction(actionCode.UPDATE, data)}
            ></Button>
            <Button
              permissionKey={BUTTON_KEY.DEL}
              icon={<DeleteOutlined />}
              onClick={() => setAction(actionCode.DELETE, data)}
            ></Button>
          </Space>
        </div>
      )
    }
  ];

  return (
    <Container>
      <div className='flex flex-col h-full p-2'>
        <Row gutter={[8, 8]}>
          <Col span={24} className='flex justify-end'>
            <div>
              <Button
                permissionKey={BUTTON_KEY.VIEW}
                htmlType='button'
                type='primary'
                className='m-2'
                onClick={() => handleExport()}
              >
                Tải về danh sách
              </Button>
            </div>
          </Col>
        </Row>

        <FlexTable
          columns={columns}
          dataSource={data}
          loading={loading}
          expandable={{ defaultExpandedRowKeys: [data?.[0]?.key] }}
          pagination={false}
          height={'calc(100vh - 156px)'}
        />

        <DetailOrgModal
          open={showAdd}
          title={detailData?.id > 0 ? 'Cập nhật' : 'Thêm mới'}
          handleSubmit={handleSubmit}
          onCancel={() => setShowAdd(false)}
          areaOptions={swapOptions(areaOptions ?? [], null)}
          setValueForm={detailData}
          orgOptions={allData}
          orgTree={swapOptions(data ?? [], [detailData?.id])}
          loading={loading}
        />

        <DeleteModalConfirm
          open={openDeleteDialog}
          onCancel={() => handleCancelDetete()}
          onConfirm={() => handleDelete()}
          name={detailData?.name}
        ></DeleteModalConfirm>
      </div>
    </Container>
  );
}
