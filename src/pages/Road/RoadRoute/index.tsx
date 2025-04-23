import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import '../../../index.css';
import ModalAdd from './components/ModalAdd';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { categoryUrlPath } from '@/constants/common';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { RoadRouteApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

const RoadRoute: React.FC = () => {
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

  const [isReload, setIsReload] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [key, setKey] = useState<string>('');
  const [form] = Form.useForm();
  const [titleModal, setTitleModal] = useState<string>('Thêm mới tuyến đường');
  const [valueForms, setValueForms] = useState<any>(null);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [cateGory, setCategory] = useState<any[]>([]);

  // ==================================== call API =================================
  const getCategory = async (params: { page: number; size: number }, contextPath: string) => {
    try {
      const res = await RoadRouteApi.getListCategory(params, contextPath);
      setCategory(res.data.content);
    } catch (_) {
    } finally {
    }
  };
  const getList = async (params: any) => {
    try {
      setLoading(true);
      const res = await RoadRouteApi.getList(params);
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadRouteApi.getDetail(params);
      setValueForms(res.data);
    } catch (_) {
    } finally {
    }
  };

  const onDelete = async (data: string) => {
    try {
      setLoading(true);
      await RoadRouteApi.deletes(data);
      message.success('Xóa tuyến đường thành công');
      getList(query);
      form.resetFields();
    } catch (error: any) {
      message.error(`Xóa tuyến đường thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      setOpenDeleteDialog(false);
    }
  };

  const handleSaveRoadRoute = async (value: { name: string; description: string; id?: string }) => {
    setLoading(true);
    try {
      const res = value.id ? await RoadRouteApi.update(value) : await RoadRouteApi.create(value);
      if (res) {
        message.success(value.id ? 'Cập nhật thành công' : 'Thêm mới thành công');
        getList(query);
        setOpenDialog(false);
      }
    } catch (error: any) {
      message.error(
        `${value.id ? 'Cập nhật' : 'Thêm mới'} thất bại: ${error?.response?.data?.errorDetail || 'Lỗi không xác định'}`
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================== Function base ========================

  const onSubmitForm = (values: any) => {
    handleSearch(values);
  };

  const handleSearch = (value: any) => {
    setQuery((pre) => ({ ...pre, ...value, page: 0 }));
  };

  const handleDialog = (title: string, actionType: 'add' | 'edit', record?: any) => {
    setOpenDialog(true);
    setTitleModal(title);
    if (actionType === 'add') {
      setValueForms({});
    } else if (record) {
      getDetail(record.id);
    }
  };

  const handleAdd = () => handleDialog('Thêm mới tuyến đường', 'add');
  const handleEdit = (record: any) => handleDialog('Cập nhật tuyến đường', 'edit', record);

  const handleExport = async () => {
    setLoading(true);
    try {
      await RoadRouteApi.exportExcel(query);
      message.success('Tải về danh sách tuyến đường thành công!');
      setLoading(false);
    } catch (error: any) {
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleDelete = (record: any) => {
    setKey(record.id);
    setOpenDeleteDialog(true);
    form.setFieldsValue({ id: record.id, deleteName: record.name });
  };

  const handleViewMap = () => {};

  // ==================================== dynamic config =================================
  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE },
    { label: 'Xem trên bản đồ', key: BUTTON_KEY.VIEW, onClick: handleViewMap }
  ];

  const columns: any[] = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '40%'
    },
    {
      title: 'Loại đường',
      dataIndex: 'roadTypeName',
      align: 'left'
    },
    {
      title: 'Chiều dài (m)',
      dataIndex: 'roadLong',
      align: 'right'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      fixed: 'right',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  // ========================== Loading base......................
  useEffect(() => {
    isReload && getList(query);
  }, [isReload]);

  useEffect(() => {
    getList(query);
    getCategory({ page: 0, size: 99999 }, categoryUrlPath.roadType);
  }, []);

  useEffect(() => {
    getList(query);
  }, [query]);

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col xxl={6} xl={6} sm={6}>
                <Input label='Tuyến đường' name='name' placeholder='Nhập tuyến đường'></Input>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Select
                  label='Loại đường'
                  placeholder='Chọn loại đường'
                  name='roadType'
                  allowClear={true}
                  showSearch={true}
                  options={cateGory}
                  fieldNames={{
                    value: 'id',
                    label: 'name'
                  }}
                  keySearch='name'
                  mode='multiple'
                />
              </Col>
              <Col xxl={12} xl={12} sm={12} className='flex justify-end'>
                <Button htmlType='submit' type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd} disabled={!permission.ADD}>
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
      {openDialog && (
        <ModalAdd
          title={titleModal}
          onCancel={onCloseDialog}
          open={openDialog}
          handleSubmit={handleSaveRoadRoute}
          setValueForm={valueForms}
          disabled={disabled}
        ></ModalAdd>
      )}
      <DeleteModalConfirm
        name={form.getFieldValue('deleteName')}
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => onDelete(key)}
      ></DeleteModalConfirm>
    </>
  );
};

export default RoadRoute;
