import { useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined as EditOutlinedIcon, PlusSquareOutlined } from '@ant-design/icons';
import { Col, Form, Row, Space, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
import { Button, Container, FlexTable } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config/common';
import { CategoryAreaApi } from '@/service/API';
import { Category } from '@/service/API/category/types';

export default function AreaCategory() {
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query] = useState({
    page: 0,
    size: 25
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [key, setKey] = useState<number>();

  useEffect(() => {
    getList(query);
  }, [query]);

  const getList = async (params: { page: number; size: number }) => {
    try {
      setLoading(true);
      const res = await CategoryAreaApi.searchCategory({
        page: params.page - 1,
        size: params.size
      });
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (params: any) => {
    try {
      const res = await CategoryAreaApi.getDetailAreaCategory(params);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  //

  const handleSubmitForm = async (value: { name: string; description: string; id: string }) => {
    try {
      setLoading(true);
      const res = await CategoryAreaApi.updateAreaCategory({
        ...value,
        parentId: value.id !== undefined ? key : null
      });
      if (res) {
        value.id !== undefined ? message.success('Cập nhật thành công') : message.success('Thêm mới thành công');
        setOpenModal(false);
        getList(query);
      }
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
    setTitleModal('Thêm mới địa phận');
  };

  // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới địa phận');
  };

  const handleEdit = (record: any) => {
    form.setFieldsValue(record);
    setOpenModal(true);
    getChiTiet(record.id);
    setKey(record.parentId);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa địa phận');
  };

  const handleDelete = (record: { id: string }) => {
    form.setFieldsValue(record);
    setOpenDeleteModal(true);
  };

  const handleAddChildren = (record: Category) => {
    setOpenModal(true);
    setValueForms({ parentId: record.id, parentCode: record.code });
    setTypeAction('add');
    setTitleModal('Thêm mới địa phận');
  };

  const columns: any = [
    // {
    //   title: '',
    //   dataIndex: 'id',
    //   align: 'center',
    //   width: '15%',
    //   render: () => ''
    // },
    {
      title: 'Mã',
      dataIndex: 'code',
      align: 'left',
      width: '15%'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '30%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'left'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '180px',
      render: (record: any) => (
        <Space>
          <Button
            permissionKey={BUTTON_KEY.ADD}
            icon={<PlusSquareOutlined />}
            onClick={() => handleAddChildren(record)}
          ></Button>
          <Button
            permissionKey={BUTTON_KEY.EDIT}
            icon={<EditOutlinedIcon />}
            onClick={() => handleEdit(record)}
          ></Button>
          <Button
            permissionKey={BUTTON_KEY.DEL}
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          ></Button>
        </Space>
      )
    }
  ];

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await CategoryAreaApi.deleteAreaCategory(form.getFieldValue('id'));
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa địa phận thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await CategoryAreaApi.exportExcel({});
      message.success('Kết xuất danh sách địa phận thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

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
            <div>
              <Button
                permissionKey={BUTTON_KEY.ADD}
                htmlType='button'
                type='primary'
                className='m-2'
                onClick={handleAdd}
              >
                Thêm mới
              </Button>
            </div>
          </Col>
        </Row>
        <FlexTable
          columns={columns}
          dataSource={listData.content?.map((e, index) => ({
            ...e,
            key: index + 1
          }))}
          pagination={false}
          // pagination={{
          //   total: listData.total,
          //   current: query.page + 1,
          //   pageSize: query.size,
          //   onChange(page, size) {
          //     setQuery((prevValue) => ({ ...prevValue, page, size }));
          //   }
          // }}
          height={'calc(100vh - 156px)'}
          loading={loading}
        />
        <AddNew
          title={titleModal}
          onCancel={closeModalCreate}
          open={openModal}
          handleSubmit={handleSubmitForm}
          setValueForm={valueForms}
          typeAction={typeAction}
          loading={loading}
        ></AddNew>
        <DeleteModalConfirm
          name={form.getFieldValue('name')}
          open={openDeleteModal}
          onCancel={() => setOpenDeleteModal(false)}
          onConfirm={() => {
            setOpenDeleteModal(false);
            onDelete();
          }}
        ></DeleteModalConfirm>
      </div>
    </Container>
  );
}
