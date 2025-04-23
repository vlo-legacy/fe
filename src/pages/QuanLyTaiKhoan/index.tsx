import React, { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Col, Form, Modal, Row, Space, message } from 'antd';
import { group } from 'console';
import '../../index.css';
import { ModalThemMoiTaiKhoan } from './components/ModalThemMoiTaiKhoan';
import { Button, Container, FlexTable, Input, Select } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config/common';
import { OrganizationApi, QuanLyTaiKhoanApi, QuyenSuDungApi, UserApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

const QuanLyTaiKhoan: React.FC = () => {
  //============== State base =================
  const [query, setQuery] = useState<any>({
    page: 1,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [isChangeForm, setIsChangeForm] = useState<boolean>(false);
  const [typeAction, setTypeAction] = useState<string>('');
  const [isReload, setIsReload] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [key, setKey] = useState<string>('');
  const [form] = Form.useForm();
  const [dataDonVi, setDataDonVi] = useState<any>();
  const [nameRecord, setNameRecord] = useState<string>('Thêm mới tài khoản');

  const [titleModal, setTitleModal] = useState<string>('Thêm mới tài khoản');
  const [valueForms, setValueForms] = useState<any>(null);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [listNhomQuyen, setListNhomQuyen] = useState<any[]>([]);

  // ==================================== call API =================================
  const callApiGetDanhSach = async (searchReq: any) => {
    const newQuery = { ...searchReq, page: searchReq.page - 1 };
    setLoading(true);
    try {
      const res = await QuanLyTaiKhoanApi.apiGetDanhSach(newQuery);
      const resposne = res.data;
      const result = {
        total: res.totalItems,
        content:
          resposne &&
          resposne.map((x: any, index: number) => ({
            ...x,
            stt: index + 1,
            groupNames: x.groupName ? x.groupName.join(' | ') : null
          }))
      };
      setListData(result);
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
      const res = await QuanLyTaiKhoanApi.apiXoa(data);
      if (res) message.success('Xóa tài khoản thành công');
      callApiGetDanhSach(query);
      clearValue();
    } catch (_) {
    } finally {
      setLoading(false);
    }
  };

  const callApiGetDanhSachNhomQuyen = async () => {
    try {
      const res = await QuyenSuDungApi.apiGetDanhSach({ page: 0, size: 999999 });
      setListNhomQuyen(res.data);
    } catch (_) {
      setListNhomQuyen([]);
    } finally {
      //
    }
  };

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setDataDonVi(res?.data);
    } catch (error) {
      setDataDonVi([]);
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

  const clearValue = () => {
    setLoading(false);
    setIsChangeForm(false);
    setOpenDeleteDialog(false);
  };

  const onSubmitForm = (values: any) => {
    handleSearch(values);
  };

  const handleSearch = (value: any) => {
    // nếu có sự thay đổi giá trị tìm kiếm,reset page,size về mặc định
    if (isChangeForm) {
      setQuery({ page: 1, size: PAGE_SIZE });
    }
    const searchReq: any = {
      page: !isChangeForm ? query.page : 1,
      size: !isChangeForm ? query.size : PAGE_SIZE,
      userName: value.tenTaiKhoan || null,
      fullName: value.hoVaTen || null,
      groupName: value.groupName || null,
      unitManagement: value.unitManagement || null
    };
    setQuery(searchReq);
    callApiGetDanhSach(searchReq);
  };

  const onDelete = (key: string) => {
    callApiXoa(key);
  };

  const hanleSave = () => { };

  const handleAdd = () => {
    setTitleModal('Thêm mới tài khoản');
    setTypeAction('add');
    setOpenDialog(true);
  };

  const handleEdit = (key: string) => {
    setOpenDialog(true);
    setTitleModal('Cập nhật tài khoản');
    setKey(key);
    setTypeAction('edit');
  };

  const handleView = (key: string) => {
    setOpenDialog(true);
    setTitleModal('Chi tiết tài khoản');
    setKey(key);
    setTypeAction('view');
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await UserApi.exportExcel(query);
      message.success('Tải về danh sách tài khoản thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleDelete = (record: any) => {
    setKey(record.id);
    setNameRecord(record.userName);
    setOpenDeleteDialog(true);
  };

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  // ======================== Function extend ========================
  const handleForgotPassword = () => {
    Modal.confirm({
      title: 'Bạn chắc chắn muốn lấy lại mật khẩu?',
      content: 'Thao tác này không thể hoàn tác.',
      okText: 'Xác nhận',
      cancelText: 'Hủy',
      onOk: () => {
        message.success('Lấy lại mật khẩu thành công!');
      },
      onCancel: () => { },
      okButtonProps: {
        size: 'small',
        style: {}
      },
      cancelButtonProps: {
        size: 'small'
      }
    });
  };

  // ==================================== dynamic config =================================
  const columns: any[] = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Tên tài khoản',
      dataIndex: 'userName',
      align: 'left',
      width: '16%'
    },
    {
      title: 'Họ và tên',
      dataIndex: 'fullName',
      align: 'left',
      width: '16%'
    },
    {
      title: 'Nhóm quyền',
      dataIndex: 'groupNames',
      align: 'left',
      width: '16%'
    },
    {
      title: 'Đơn vị quản lý',
      dataIndex: 'nameUnitManagement',
      align: 'left',
      width: '16%'
    },
    {
      title: 'Thời gian đăng nhập gần nhất',
      dataIndex: 'lastLoginTime',
      align: 'center',
      width: '16%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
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
    callApiGetDanhSachNhomQuyen();
    callApiGetDanhSach(query);
    fetchTree();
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
              <Col xxl={4} xl={4} sm={4}>
                <Input
                  label='Nhập tên tài khoản'
                  name='tenTaiKhoan'
                  placeholder='Tên tài khoản'
                  onBlur={() => setIsChangeForm(true)}
                ></Input>
              </Col>
              <Col xxl={4} xl={4} sm={4}>
                <Input
                  label='Họ và tên'
                  name='hoVaTen'
                  placeholder='Họ và tên'
                  onBlur={() => setIsChangeForm(true)}
                ></Input>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Select
                  label='Nhóm quyền'
                  placeholder='Nhóm quyền'
                  name='groupName'
                  allowClear={true}
                  showSearch={true}
                  options={listNhomQuyen}
                  fieldNames={{
                    value: 'name',
                    label: 'name'
                  }}
                  onBlur={() => setIsChangeForm(true)}
                ></Select>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Treeselect
                  name='unitManagement'
                  options={swapOptions(dataDonVi ?? [])}
                  label={'Đơn vị quản lý'}
                  placeholder={`Chọn đơn vị quản lý`}
                  multiple={false}
                  allowClear={true}
                />
              </Col>
              <Col xxl={4} xl={4} sm={4} className='flex justify-end' style={{ marginTop: 7 }}>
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
                    permissionKey={BUTTON_KEY.ADD}
                    htmlType='button'
                    type='primary'
                    style={{ marginRight: '1rem' }}
                    onClick={handleAdd}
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
            dataSource={listData.content}
            columns={columns}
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
        <ModalThemMoiTaiKhoan
          title={titleModal}
          onCancel={onCloseDialog}
          open={openDialog}
          handleSubmit={hanleSave}
          setValueForm={valueForms}
          disabled={disabled}
          propKey={key}
          propTypeAction={typeAction}
          propSetIsReload={setIsReload}
          propListNhomQuyen={swapOptions(listNhomQuyen ?? [])}
          orgTree={swapOptions(dataDonVi ?? [])}
        ></ModalThemMoiTaiKhoan>
      )}
      <DeleteModalConfirm
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => onDelete(key)}
        name={nameRecord}
      />
    </>
  );
};

export default QuanLyTaiKhoan;
