import { useEffect, useState } from 'react';
import { Col, Dropdown, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
import { typeBridge } from './config';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { LOCAL_STORAGE } from '@/constants/common';
import { usePermissionCheck } from '@/hooks';
import { OtherBridgeApi, TrafficIntersectionApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

export default function OtherBridge() {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState<Param.PageParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<any>([]);
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [querySearch, setQuerySearch] = useState<any>(null);
  const [listDataDoanDuong, setListDataDoanDuong] = useState<any>([]);
  const [recDelete, setRecDelete] = useState<any>({});

  useEffect(() => {
    getList(query);
  }, [query]);

  const getList = async (values: any) => {
    try {
      setLoading(true);
      const dataSearch = {
        ...query,
        ...values
      };
      const res = await OtherBridgeApi.getListOtherBridge(dataSearch);
      setListData(res.data);
      setQuerySearch(dataSearch);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (params: any) => {
    try {
      const res = await OtherBridgeApi.getDetailOtherBridge(params);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await OtherBridgeApi.updateOtherBridge(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await OtherBridgeApi.createOtherBridge(value);
        if (res) message.success('Thêm mới thành công');
      }
      setOpenModal(false);
      getList(query);
    } catch (error: any) {
      value.id
        ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
        : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };

  const closeModalCreate = () => {
    setOpenModal(false);
    setTitleModal('Thêm mới loại cầu khác');
  };
  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới loại cầu khác');
  };

  const handleEdit = (record: any) => {
    form.setFieldsValue(record);
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa loại cầu khác');
  };

  const handleDelete = (record: { id: string; name: string }) => {
    setRecDelete({
      id: record.id,
      name: record.name
    });
    setOpenDeleteModal(true);
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await OtherBridgeApi.deleteOtherBridge(recDelete.id);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa loại cầu khác thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await OtherBridgeApi.exportExcel(querySearch);
      message.success('Kết xuất danh sách loại cầu khác thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const getListDoanDuong = async () => {
    const userInfo = localStorage.getItem(LOCAL_STORAGE.USER_INFO);
    const user = JSON.parse(userInfo ? userInfo : '');
    try {
      setLoading(true);
      const res = await TrafficIntersectionApi.getListRoad({
        page: 0,
        size: 100,
        organizationId: user.unitManagement
      });
      setListDataDoanDuong(res.data.content);
    } catch (error) {
    } finally {
    }
  };

  const onSubmitForm = (values: any) => {
    getList(values);
  };

  useEffect(() => {
    getListDoanDuong();
  }, []);
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '25%'
    },
    {
      title: 'Loại cầu',
      dataIndex: 'bridgeTypeName',
      align: 'left',
      width: '25%'
    },
    {
      title: 'Khoảng cách so với Km0(m)',
      dataIndex: 'distanceToKm0',
      align: 'right',
      width: '25%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE }
  ];

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                label={'Đoạn đường'}
                placeholder={`Chọn đoạn đường`}
                name='roadDistanceId'
                allowClear={true}
                showSearch={true}
                options={listDataDoanDuong}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                keySearch='name'
              />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                width='100%'
                label='Loại cầu'
                placeholder='Chọn loại cầu'
                name='bridgeTypes'
                options={typeBridge}
              />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Input label='Cầu' name='keySearch' placeholder='Nhập tên cầu' />
            </Col>
            <Col xxl={6} xl={6} sm={6} className='flex justify-end'>
              <Button htmlType='submit' type='primary' className='m-2'>
                Tìm kiếm
              </Button>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col span={24} className='flex justify-end'>
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd} disabled={!permission.ADD}>
                  Thêm mới
                </Button>
              </div>
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={() => handleExport()}>
                  Tải về danh sách
                </Button>
              </div>
            </Col>
          </Row>
          <FlexTable
            height={'calc(100vh - 255px)'}
            columns={columns}
            dataSource={listData?.content?.map((e: any, index: any) => ({
              ...e,
              stt: index + 1
            }))}
            pagination={{
              total: listData.total,
              current: query.page + 1,
              pageSize: query.size,
              onChange(page, size) {
                setQuery((prevValue) => ({ ...prevValue, page: page - 1, size }));
              }
            }}
            loading={loading}
          />
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
            listDataDoanDuong={listDataDoanDuong}
          />
          <DeleteModalConfirm
            name={recDelete.name}
            open={openDeleteModal}
            onCancel={() => setOpenDeleteModal(false)}
            onConfirm={() => {
              setOpenDeleteModal(false);
              onDelete();
            }}
          ></DeleteModalConfirm>
        </div>
      </Form>
    </Container>
  );
}
