import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { IntersectionRoad } from './IntersectionRoad';
import AddNew from './components/AddNew';
import { StatusList, typeIntersection } from './config';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { CategoryAreaApi, OrganizationApi, TrafficIntersectionApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';

export default function TrafficIntersection() {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [listData, setListData] = useState<any>([]);
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [querySearch, setQuerySearch] = useState<any>(null);
  const [area, setArea] = useState();
  const [dataArea, setDataArea] = useState<any>();
  const [openTuyenDuong, setOpenTuyenDuong] = useState(false);
  const [idIntersection, setIdIntersection] = useState<any>();
  const [dataDonVi, setDataDonVi] = useState<any>();
  const [groupSelected, setGroupSelected] = useState<any>(null);
  const [recDelete, setRecDelete] = useState<any>({});

  const [query, setQuery] = useState<Param.PageParams>({
    page: 0,
    size: PAGE_SIZE
  });
  useEffect(() => {
    getList(query);
  }, [query, groupSelected]);

  const getList = async (values: any) => {
    try {
      setLoading(true);
      const dataSearch = {
        ...query,
        ...values,
        categoryAreaId: area
      };
      const res = await TrafficIntersectionApi.getListTrafficIntersection(dataSearch);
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
      const res = await TrafficIntersectionApi.getDetailTrafficIntersection(params);
      setValueForms(res);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any, listImage: any) => {
    const formData = new FormData();
    formData.append('data ', JSON.stringify(value));
    if (listImage) {
      const file = listImage[0];
      formData.append('image', file?.originFileObj || null);
    }
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await TrafficIntersectionApi.updateTrafficIntersection(formData);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await TrafficIntersectionApi.createTrafficIntersection(formData);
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
    setTitleModal('Thêm mới loại nút giao');
  };
  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới loại nút giao');
  };

  const handleEdit = (record: any) => {
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa loại nút giao');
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
      const res = await TrafficIntersectionApi.deleteTrafficIntersection(recDelete.id);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa loại nút giao thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await TrafficIntersectionApi.exportExcel(querySearch);
      message.success('Kết xuất danh sách loại nút giao thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const handleChangeArea = (value: any) => {
    setArea(value);
  };

  const onSubmitForm = (values: any) => {
    setGroupSelected('');
    setQuery((pre) => ({ ...pre, page: 0, ...values }));
  };

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const onGetListArea = async () => {
    try {
      setLoading(true);
      const res = await CategoryAreaApi.searchCategory({
        page: 0,
        size: 100
      });
      setDataArea(res.data.content);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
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

  const handleOpenTuyenDuong = (record: any) => {
    setOpenTuyenDuong(true);
    setIdIntersection(record.id);
  };

  const closeTuyenDuong = () => {
    setOpenTuyenDuong(false);
    // setTitleModal('Thêm mới loại cầu lớn');
  };

  useEffect(() => {
    onGetListArea();
    fetchTree();
  }, []);

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Tên nút giao',
      dataIndex: 'name',
      align: 'left',
      width: '30%'
    },
    {
      title: 'Địa phận',
      dataIndex: 'categoryAreaName',
      align: 'left',
      width: '20%'
    },
    {
      title: 'Loại nút giao',
      dataIndex: 'typeDescription',
      align: 'center',
      width: '15%'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'statusDescription',
      align: 'center',
      width: '15%'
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
    { label: 'Danh sách tuyến đường thuộc nút', key: '1', onClick: () => handleOpenTuyenDuong(record) },
  ];

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={5} xl={5} sm={5}>
              <Select
                label='Loại nút giao'
                placeholder='Chọn loại nút giao'
                name='types'
                allowClear={true}
                showSearch={true}
                options={typeIntersection}
                keySearch='name'
                mode='multiple'
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <Treeselect
                options={swapOptions(dataArea ?? [])}
                label='Địa phận'
                placeholder='Chọn địa phận'
                multiple={false}
                onChange={handleChangeArea}
                defaultValue={area}
                showParentName={true}
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <Select
                label='Trạng thái'
                placeholder='Chọn trạng thái'
                name='statuses'
                allowClear={true}
                showSearch={true}
                options={StatusList}
                keySearch='name'
                mode='multiple'
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <Input label='Tên nút giao' name='name' placeholder='Nhập tên nút giao' />
            </Col>
            <Col xxl={4} xl={4} sm={4} className='flex justify-end'>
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
            dataSource={listData?.content?.map((e: any, index: any) => ({
              ...e,
              stt: index + 1 + query.page * query.size
            }))}
            loading={loading}
            pagination={{
              total: listData.total,
              current: query.page,
              pageSize: query.size,
              onChange(page, size) {
                setQuery((prevValue) => ({ ...prevValue, page: page, size }));
              }
            }}
          />
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
            listDataArea={swapOptions(dataArea ?? [])}
            listDataDonVi={swapOptions(dataDonVi ?? [])}
          />
          <IntersectionRoad
            title={'Danh sách tuyến đường thuộc nút giao'}
            onCancel={closeTuyenDuong}
            open={openTuyenDuong}
            idIntersection={idIntersection}
            listArea={swapOptions(dataArea ?? [])}
            listDataDonVi={swapOptions(dataDonVi ?? [])}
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
