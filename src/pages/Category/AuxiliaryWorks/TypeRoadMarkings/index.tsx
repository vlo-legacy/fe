import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
import { Button, Container, FlexTable, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { RoadMarkingsOptionType } from '@/constants/common';
import { RoadMarkingsApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';

export default function TypeRoadMarkings() {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState<Param.PageParams>({
    page: 0,
    size: PAGE_SIZE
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
  const [querySearch, setQuerySearch] = useState<any>(null);
  const [groupSelected, setGroupSelected] = useState<any>(null);
  const [recDelete, setRecDelete] = useState<any>({});

  useEffect(() => {
    getList(query);
  }, [query, groupSelected]);

  const getList = async (values: any) => {
    try {
      setLoading(true);
      const dataSearch = {
        ...query,
        keySearch: values?.keySearch
      };
      const res = await RoadMarkingsApi.getListRoadMarkings(dataSearch);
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
      const res = await RoadMarkingsApi.getDetailRoadMarkings(params);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await RoadMarkingsApi.updateRoadMarkings(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await RoadMarkingsApi.createRoadMarkings(value);
        if (res) message.success('Thêm mới thành công');
      }
      getList(query);
      setOpenModal(false);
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
    setTitleModal('Thêm mới loại biển báo');
  };

  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setTitleModal('Thêm mới loại biển báo');
  };

  const handleEdit = (record: any) => {
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa loại biển báo');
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
      const res = await RoadMarkingsApi.deleteRoadMarkings(recDelete.id);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa loại biển báo thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await RoadMarkingsApi.exportExcel(querySearch);
      message.success('Kết xuất danh sách loại biển báo thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onSubmitForm = (values: any) => {
    setGroupSelected('');
    setQuery((pre) => ({ ...pre, page: 0, ...values }));
  };

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Phân loại',
      dataIndex: 'markingType',
      align: 'center',
      width: '25%',
      render: (shape: any) => {
        const record = RoadMarkingsOptionType.find((item) => item.value == shape);
        return <div style={{ textAlign: 'left' }}>{record ? record.label : ''}</div>;
      }
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '25%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'left',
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
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE },
  ];

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                width='100%'
                label='Phân loại'
                name='type'
                options={RoadMarkingsOptionType}
              // onChange={handleChangeType}
              />
            </Col>

            <Col xxl={18} xl={18} sm={18} className='flex justify-end'>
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
            height={'calc(100vh - 250px)'}
            columns={columns}
            dataSource={listData.content?.map((e, index) => ({
              ...e,
              stt: index + 1 + query.page * query.size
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
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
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
