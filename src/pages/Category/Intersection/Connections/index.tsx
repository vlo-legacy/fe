import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import ModalAdd from './components/ModalAdd';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { useDanhMuc } from '@/hooks';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { ConnectionsApi, RoadCutFaceApi } from '@/service/API';
import { actionCode, isUpdate } from '@/utilities/actions';
import { PAGE_SIZE } from '@/utilities/pagination';

const Connections: React.FC = () => {
  const permission = usePermissionCheck();
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });

  const [isChangeForm, setIsChangeForm] = useState<boolean>(false);
  const [faceDistanceOptions, setFaceDistanceOptions] = useState([]);
  const [statusOptions] = useDanhMuc(['connection-status']);
  const [isReload, setIsReload] = useState<boolean>(false);
  const [showAdd, setShowAdd] = useState<boolean>(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [form] = Form.useForm();
  const [detailData, setDetailData] = useState<any>();
  const [titleModal, setTitleModal] = useState<string>('');

  const getList = async (params: any) => {
    try {
      setLoading(true);
      const res = await ConnectionsApi.search(params);
      setListData(res.data);
    } catch (error) {
      message.error('Lấy thông tin thất bại');
    } finally {
      setLoading(false);
    }
  };

  const getFaceDistanceOptions = async () => {
    try {
      setLoading(true);
      const res: any = await RoadCutFaceApi.getList({ page: 0, size: 100 });
      setFaceDistanceOptions(res.data?.content);
    } catch (error) {
      setFaceDistanceOptions([]);
      message.error('Lấy thông tin thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      if (detailData?.id > 0) {
        await ConnectionsApi.deleteOne(detailData?.id);
      }
      setOpenDeleteDialog(false);
      getList(query);
      message.success('Xóa thành công');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error('Xóa thất bại');
      setLoading(false);
    }
  };

  const setAction = async (act: string, data: any) => {
    try {
      let _detail;
      if (isUpdate(act)) {
        const resDetail = await ConnectionsApi.detail(data?.id);

        if (resDetail?.data) {
          _detail = resDetail?.data;
        }
      } else {
        _detail = data;
      }
      if (actionCode.CREATE === act) {
        setDetailData({});
        setShowAdd(true);
        setTitleModal('Thêm mới ');
      } else if (actionCode.DELETE === act) {
        setDetailData({ ...data });
        setOpenDeleteDialog(true);
      } else {
        setDetailData({
          ..._detail
        });
        setShowAdd(true);
        setTitleModal('Cập nhật ');
      }
    } catch (error: any) {
      console.log('error', error);
      message.error('Lấy thông tin thất bại: ' + error?.response?.data?.errorDetail);
    }
  };

  const handleSubmit = async (value: any) => {
    setLoading(true);
    try {
      const res = value.id ? await ConnectionsApi.update(value) : await ConnectionsApi.create(value);
      if (res) {
        message.success(value.id ? 'Cập nhật thành công' : 'Thêm mới thành công');
        getList(query);
        setShowAdd(false);
      }
    } catch (error: any) {
      message.error(
        `${value.id ? 'Cập nhật' : 'Thêm mới'} thất bại: ${error?.response?.data?.errorDetail || 'Lỗi không xác định'}`
      );
    } finally {
      setLoading(false);
    }
  };

  const onSubmitForm = (values: any) => {
    handleSearch(values);
  };

  const handleSearch = (value: any) => {
    setQuery((pre) => ({ ...pre, ...value, page: 0 }));
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await ConnectionsApi.exportExcel(query);
      message.success('Tải về danh sách thành công!');
      setLoading(false);
    } catch (error: any) {
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onCloseDialog = () => {
    setShowAdd(false);
  };

  const menuItems = (record: any): MenuProps['items'] => [
    {
      label: 'Cập nhật',
      key: '1',
      onClick: () => setAction(actionCode.UPDATE, record),
      disabled: !permission.EDIT
    },
    { label: 'Xóa', key: '2', onClick: () => setAction(actionCode.DELETE, record), disabled: !permission.DELETE }
  ];

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Tên', dataIndex: 'name', align: 'left', width: '25%' },
    { title: 'Đoạn đường', dataIndex: 'faceDistanceName', align: 'left', width: '25%' },
    { title: 'Khoảng cách so với KM0 (m)', dataIndex: 'range', align: 'right', width: '15%' },
    { title: 'Chiều rộng', dataIndex: 'width', align: 'right', width: '15%' },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  useEffect(() => {
    isReload && getList(query);
  }, [isReload]);

  useEffect(() => {
    getList(query);
  }, [query]);

  useEffect(() => {
    getFaceDistanceOptions();
  }, []);

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col xxl={6} xl={6} sm={6}>
                <Select
                  label='Đoạn đường'
                  placeholder='Chọn đoạn đường'
                  name='faceDistanceId'
                  allowClear={true}
                  showSearch={true}
                  options={faceDistanceOptions}
                  fieldNames={{
                    value: 'id',
                    label: 'name'
                  }}
                ></Select>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Input label='Tên' name='keySearch' placeholder='Nhập tên' onBlur={() => setIsChangeForm(true)}></Input>
              </Col>
              <Col xxl={12} xl={12} sm={12} className='flex justify-end'>
                <Button htmlType='submit' type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button
                  htmlType='button'
                  type='primary'
                  className='m-2'
                  onClick={() => setAction(actionCode.CREATE, null)}
                  disabled={!permission.ADD}
                >
                  Thêm mới
                </Button>
                <Button
                  htmlType='submit'
                  type='primary'
                  className='m-2'
                  style={{ marginRight: '1rem' }}
                  onClick={handleExport}
                >
                  Tải về danh sách
                </Button>
              </Col>
            </Row>
          </div>
          <div className='px-2'>
            <FlexTable
              height={'calc(100vh - 255px)'}
              rowKey={(record, index) => `${record.id}${index}`}
              columns={columns}
              dataSource={listData.content?.map((e, index) => ({
                ...e,
                key: query.page * query.size + index + 1
              }))}
              pagination={{
                total: listData.total,
                current: query.page,
                pageSize: query.size,
                onChange(page, size) {
                  setQuery((prevValue) => ({ ...prevValue, page: page, size }));
                }
              }}
              loading={loading}
            />
          </div>
        </Form>
      </Container>
      {showAdd && (
        <ModalAdd
          title={titleModal}
          onCancel={onCloseDialog}
          open={showAdd}
          handleSubmit={handleSubmit}
          setValueForm={detailData}
          loading={loading}
          faceDistances={faceDistanceOptions}
          statuses={statusOptions}
        ></ModalAdd>
      )}
      <DeleteModalConfirm
        name={detailData?.name}
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => handleDelete()}
      ></DeleteModalConfirm>
    </>
  );
};

export default Connections;
