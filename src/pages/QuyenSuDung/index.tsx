import React, { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Col, Form, Modal, Row, Space, Table, message } from 'antd';
import { ModalThemMoiNhomQuyen } from './components/ModalThemMoiNhomQuyen';
import { Button, Container, FlexTable, Input } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { QuyenSuDungApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

interface Role {
  name: string;
  description?: string;
  subRoles?: Role[];
  action?: string[];
  leaf?: boolean;
  parentRoleName?: string;
  attributes?: any[];
}

const QuyenSuDung: React.FC = () => {
  // khai báo các state
  const [form] = Form.useForm();
  const [query, setQuery] = useState<any>({
    page: 1,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [isChangeForm, setIsChangeForm] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [titleModal, setTitleModal] = useState<string>('Thêm mới nhóm quyền');
  const [valueForms, setValueForms] = useState<any>(null);
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });

  const [key, setKey] = useState<string>('');
  const [totalData, setTotalData] = useState<any>();
  const [dataTreeTemplate, setDataTreeTemplate] = useState<Role[]>([]);
  const [listRoles, setListRoles] = useState<Role[]>([]);
  const [typeAction, setTypeAction] = useState<string>('');
  const [isReload, setIsReload] = useState<boolean>(false);

  // ==================================== call API =================================
  const callapiGetTreeDanhSachQuyen = async (type: string) => {
    setLoading(true);
    try {
      const res = await QuyenSuDungApi.apiGetTreeDanhSachQuyen(type);
      const generateUniqueId = () => `role-${Date.now()}-${Math.random()}`;
      const updatedData = res.map((item: Role) => ({
        ...item,
        id: generateUniqueId(),
        subRoles: item.subRoles?.map((subItem) => ({
          ...subItem,
          id: generateUniqueId()
        }))
      }));
      setTotalData((prev: any) => ({
        ...prev,
        [type]: updatedData
      }));
    } catch (_) {
      setTotalData({});
    } finally {
      clearValue();
      setIsReload(false);
    }
  };

  const callapiGetDanhSachQuyen = async () => {
    setLoading(true);
    try {
      const res = await QuyenSuDungApi.apiGetDanhSachQuyen();
      setListRoles(res);
    } catch (_) {
      setDataTreeTemplate([]);
    } finally {
      clearValue();
      setIsReload(false);
    }
  };

  const callApiGetDanhSach = async (searchReq: any) => {
    setLoading(true);
    const newQuery = { ...searchReq, page: searchReq.page - 1 };
    try {
      const res = await QuyenSuDungApi.apiGetDanhSach(newQuery);
      const result = {
        total: res.totalItems || 0,
        content:
          res &&
          res.data &&
          (res.data.map((x: any, index: number) => ({
            ...x,
            stt: index + 1
          })) as [])
      };
      setListData(result);
      setIsReload(false);
    } catch (_) {
      setListData({
        total: 0,
        content: []
      });
    } finally {
      clearValue();
      setIsReload(false);
    }
  };

  const callApiXoa = async (data: string) => {
    try {
      setLoading(true);
      const res = await QuyenSuDungApi.apiXoa(data);
      if (res) message.success('Xóa nhóm quyền thành công');
      callApiGetDanhSach(query);
      clearValue();
    } catch {
    } finally {
      setLoading(false);
    }
  };

  // ======================== Function base ========================
  // phân trang
  const handleChangePage = (page: number, size: number) => {
    let newQuery = { ...query };
    // next trang
    if (query.size == size) {
      newQuery = { ...newQuery, page: page };
    }
    // doi so luong bản ghi 1 trang
    else {
      newQuery = { ...newQuery, page: 1, size: size };
    }
    setQuery(newQuery);
    callApiGetDanhSach(newQuery);
  };

  const handleSearch = (value: any) => {
    // nếu có sự thay đổi giá trị tìm kiếm,reset page,size về mặc định
    if (isChangeForm) {
      setQuery({ page: 1, size: PAGE_SIZE });
    }
    const searchReq: any = {
      page: !isChangeForm ? query.page : 1,
      size: !isChangeForm ? query.size : PAGE_SIZE,
      name: value.tenNhomQuyen || null
    };
    setQuery(searchReq);
    callApiGetDanhSach(searchReq);
  };

  const onSubmitForm = (values: any) => {
    handleSearch(values);
  };

  const handleAdd = () => {
    setTitleModal('Thêm mới nhóm quyền');
    setTypeAction('add');
    setOpenDialog(true);
    setDataTreeTemplate(totalData['ADD']);
  };

  const handleEdit = (key: string) => {
    setOpenDialog(true);
    setTitleModal('Cập nhật nhóm người dùng');
    setKey(key);
    setTypeAction('edit');
    setDataTreeTemplate(totalData['EDIT']);
  };

  const handleView = (key: string) => {
    setOpenDialog(true);
    setTitleModal('Chi tiết nhóm quyền');
    setKey(key);
    setTypeAction('view');
    setDataTreeTemplate(totalData['EDIT']);
  };

  const handleDelete = (record: any) => {
    setKey(record.id);
    setOpenDeleteDialog(true);
    form.setFieldsValue(record);
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const clearValue = () => {
    setLoading(false);
    setIsChangeForm(false);
    setOpenDeleteDialog(false);
  };

  const onDelete = (key: string) => {
    callApiXoa(key);
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await QuyenSuDungApi.exportExcel(query);
      message.success('Tải về danh sách nhóm quyền thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  // ==================================== dynamic config =================================
  const actionCol: any[] = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      width: '15%',
      render: (text: React.ReactNode) => <div style={{ textAlign: 'left' }}>{text}</div>
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'center',
      width: '24%',
      render: (text: React.ReactNode) => <div style={{ textAlign: 'left' }}>{text}</div>
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '8%',
      render: (record: any) => (
        <div className='flex justify-center'>
          <Space>
            <Button
              permissionKey={BUTTON_KEY.VIEW}
              icon={<EyeOutlined />}
              onClick={() => handleView(record.id)}
            ></Button>
            <Button
              permissionKey={BUTTON_KEY.EDIT}
              icon={<EditOutlined />}
              onClick={() => handleEdit(record.id)}
            ></Button>
            <Button
              permissionKey={BUTTON_KEY.DEL}
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            ></Button>
          </Space>
        </div>
      )
    }
  ];

  // ========================== Loading base......................
  useEffect(() => {
    callApiGetDanhSach(query);
    callapiGetTreeDanhSachQuyen('ADD');
    callapiGetTreeDanhSachQuyen('EDIT');

    // callapiGetDanhSachQuyen()
  }, []);

  useEffect(() => {
    isReload && callApiGetDanhSach(query);
  }, [isReload]);

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col gap-2 p-2'>
            <Row gutter={[8, 8]}>
              <Col sm={24} className='flex justify-between'>
                <Input label='Tên nhóm' name='tenNhomQuyen' placeholder='Nhập tên nhóm' width={'150%'}></Input>
                <Button
                  htmlType='button'
                  type='primary'
                  style={{ marginRight: '1rem' }}
                  onClick={() => onSubmitForm(form.getFieldsValue())}
                  permissionKey={BUTTON_KEY.VIEW}
                >
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <div>
                  <Button
                    permissionKey={BUTTON_KEY.VIEW}
                    htmlType='button'
                    type='primary'
                    style={{ marginRight: '1rem' }}
                    onClick={handleExport}
                  >
                    Tải về danh sách
                  </Button>
                  <Button
                    htmlType='button'
                    type='primary'
                    style={{ marginRight: '1rem' }}
                    onClick={handleAdd}
                    permissionKey={BUTTON_KEY.ADD}
                  >
                    Thêm mới
                  </Button>
                </div>
              </Col>
            </Row>
          </div>
        </Form>
        <div className='px-2'>
          <FlexTable
            rowKey={(record, index) => `${record.id}${index}`}
            // dataSource={listData.content}
            dataSource={listData.content?.map((e, index) => ({
              ...e,
              key: index + 1
            }))}
            columns={actionCol}
            pagination={{
              total: listData.total,
              current: query.page,
              pageSize: query.size,
              onChange: (page, size) => handleChangePage(page, size)
            }}
            loading={loading}
          />
        </div>
      </Container>
      {openDialog && (
        <ModalThemMoiNhomQuyen
          title={titleModal}
          onCancel={onCloseDialog}
          open={openDialog}
          handleSubmit={() => null}
          setValueForm={valueForms}
          propKey={key}
          propDataTree={dataTreeTemplate}
          propListRoles={listRoles}
          propTypeAction={typeAction}
          propSetIsReload={setIsReload}
        ></ModalThemMoiNhomQuyen>
      )}
      <DeleteModalConfirm
        name={form.getFieldValue('name')}
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => onDelete(key)}
      />
    </>
  );
};

export default QuyenSuDung;
