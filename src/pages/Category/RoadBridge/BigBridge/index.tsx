import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AbutmentBridge } from './AbutmentBridge';
import { BearingBridge } from './BearingBridge';
import { PillarBridge } from './PillarBridge';
import { SpanBridge } from './SpanBridge';
import { AddNew } from './components/AddNew';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';
import { BigBridgeApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

export default function BigBridge() {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [openMoCau, setOpenMoCau] = useState(false);
  const [openTruCau, setOpenTruCau] = useState(false);
  const [openGoiCau, setOpenGoiCau] = useState(false);
  const [openNhipCau, setOpenNhipCau] = useState(false);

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
  const [typeBridge, setTypeBridge] = useState<any>();
  const [idBridge, setIdBridge] = useState<any>();
  const [groupSelected, setGroupSelected] = useState<any>(null);
  const [recDelete, setRecDelete] = useState<any>({});
  const [recBridge, setRecBridge] = useState<any>({});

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
      const res = await BigBridgeApi.getListBigBridge(dataSearch);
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
      const res = await BigBridgeApi.getDetailBigBridge(params);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const onGetTypeBridge = async () => {
    try {
      const res = await BigBridgeApi.getTypeBridge();
      setTypeBridge(res?.data?.content);
    } catch (error) {
      setTypeBridge([]);
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await BigBridgeApi.updateBigBridge(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await BigBridgeApi.createBigBridge(value);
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
    setTitleModal('Thêm mới loại cầu lớn');
  };

  const closeMoCau = () => {
    setOpenMoCau(false);
  };

  const closeTruCau = () => {
    setOpenTruCau(false);
  };
  const closeGoiCau = () => {
    setOpenGoiCau(false);
  };
  const closeNhipCau = () => {
    setOpenNhipCau(false);
  };
  const handleOpenMoCau = (record: any) => {
    setOpenMoCau(true);
    setIdBridge(record.id);
  };

  const handleOpenTruCau = (record: any) => {
    setOpenTruCau(true);
    setIdBridge(record.id);
  };
  const handleOpenNhipCau = (record: any) => {
    setOpenNhipCau(true);
    setRecBridge(record);
  };
  const handleOpenGoiCau = (record: any) => {
    setOpenGoiCau(true);
    setIdBridge(record.id);
  };
  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới loại cầu lớn');
  };

  const handleEdit = (record: any) => {
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa loại cầu lớn');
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
      const res = await BigBridgeApi.deleteBigBridge(recDelete.id);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa loại cầu lớn thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await BigBridgeApi.exportExcel(querySearch);
      message.success('Kết xuất danh sách loại cầu lớn thành công!');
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

  useEffect(() => {
    onGetTypeBridge();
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
      title: 'Khoảng cách so với Km0(m)',
      dataIndex: 'distanceToKm0',
      align: 'right',
      width: '25%'
    },
    {
      title: 'Chiều dài(m)',
      dataIndex: 'length',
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
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE },
    { label: 'Mố cầu', key: '3', onClick: () => handleOpenMoCau(record) },
    { label: 'Trụ cầu', key: '4', onClick: () => handleOpenTruCau(record) },
    { label: 'Gối cầu', key: '5', onClick: () => handleOpenGoiCau(record) },
    { label: 'Nhịp cầu', key: '6', onClick: () => handleOpenNhipCau(record) }
  ];

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={6} xl={6} sm={6}>
              <Input label='Cầu lớn' name='keySearch' placeholder='Nhập cầu lớn' />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                width='100%'
                label='Loại cầu lớn'
                placeholder='Chọn loại cầu lớn'
                name='bridgeTypeId'
                options={typeBridge}
                mode='multiple'
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12} className='flex justify-end'>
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
            listTypeBridge={typeBridge}
          />
          <AbutmentBridge title={'Danh sách mố cầu'} onCancel={closeMoCau} open={openMoCau} idBridge={idBridge} />
          <PillarBridge title={'Danh sách trụ cầu'} onCancel={closeTruCau} open={openTruCau} idBridge={idBridge} />
          <BearingBridge title={'Danh sách gối cầu'} onCancel={closeGoiCau} open={openGoiCau} idBridge={idBridge} />
          <SpanBridge title={'Danh sách nhịp cầu'} onCancel={closeNhipCau} open={openNhipCau} recBridge={recBridge} />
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
