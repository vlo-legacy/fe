import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import AddNew from './components/AddNew';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { LOCAL_STORAGE } from '@/constants/common';
import { LevelCrossingType } from '@/constants/common';
import { usePermissionCheck } from '@/hooks';
import { LevelCrossingsApi, TrafficIntersectionApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

export default function LevelCrossings() {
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
  const [listDataDoanDuong, setListDataDoanDuong] = useState<any>([]);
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
        ...values
      };
      const res = await LevelCrossingsApi.getListLevelCrossing(dataSearch);
      setListData(res.data);
      setQuerySearch(dataSearch);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (id: any) => {
    try {
      const res = await LevelCrossingsApi.getDetailLevelCrossing(id);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await LevelCrossingsApi.updateLevelCrossing(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await LevelCrossingsApi.createLevelCrossing(value);
        if (res) message.success('Thêm mới thành công');
      }
      getList(query);
      setLoading(false);
    } catch (error: any) {
      value.id
        ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
        : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setOpenModal(false);
    }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await LevelCrossingsApi.deleteLevelCrossing(recDelete.id);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa đường ngang (giao cắt đường sắt) thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await LevelCrossingsApi.exportExcel(querySearch);
      message.success('Kết xuất danh sách đường ngang (giao cắt đường sắt) thành công!');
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

  const closeModalCreate = () => {
    setOpenModal(false);
    setTitleModal('Thêm mới đường ngang (giao cắt đường sắt)');
  };

  // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới đường ngang (giao cắt đường sắt)');
  };

  const handleEdit = (record: any) => {
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa đường ngang (giao cắt đường sắt)');
  };

  const handleDelete = (record: { id: string; name: string }) => {
    setRecDelete({
      id: record.id,
      name: record.name
    });
    setOpenDeleteModal(true);
  };

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left'
    },
    {
      title: 'Loại đường ngang',
      dataIndex: 'levelCrossingTypeName',
      align: 'left'
    },
    {
      title: 'Khoảng cách so với Km0(m)',
      dataIndex: 'distanceToKm0',
      align: 'right'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE }
  ];

  const onSubmitForm = (values: any) => {
    setGroupSelected('');
    setQuery((pre) => ({ ...pre, page: 0, ...values }));
  };

  useEffect(() => {
    getListDoanDuong();
  }, []);

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                label={'Đoạn đường'}
                placeholder={`Chọn đoạn đường`}
                name='roadId'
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
                label='Loại đường ngang'
                placeholder='Chọn Loại đường ngang'
                name='types'
                allowClear={true}
                showSearch={true}
                options={LevelCrossingType}
                keySearch='name'
                mode='multiple'
              />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Input
                label='Đường ngang(Giao cắt đường sắt)'
                name='name'
                placeholder='Nhập đường ngang(Giao cắt đường sắt)'
              />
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
          />
        </div>
      </Form>
    </Container>
  );
}
