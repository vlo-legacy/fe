import { useEffect, useState } from 'react';
import { Col, ModalProps, Form, Row, message } from 'antd';
import { Button, FlexTable, TableAction, Drawer } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BigBridgeApi } from '@/service/API';
import { AddNew } from './components/AddNew';
import { MenuProps } from 'antd/lib';
import { usePermissionCheck } from '@/hooks';
import { BUTTON_KEY } from '@/config';


interface SpanBridgeProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  recBridge: any;
}

export const SpanBridge: React.FC<SpanBridgeProps> = ({
  recBridge,
  open,
  onCancel,
  title,
}) => {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query] = useState({
    page: 0,
    size: 25
  });
  const [listData, setListData] = useState<any>([]);
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [recDelete, setRecDelete] = useState<any>({});

  const getList = async () => {
    try {
      setLoading(true);
      const res = await BigBridgeApi.getListSpanBridge(recBridge.id);
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (id: any) => {
    try {
      const res = await BigBridgeApi.getDetailSpanBridge(id, recBridge.id);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      value.bigBridgeId = recBridge.id
      if (value.id !== undefined) {
        const res = await BigBridgeApi.updateSpanBridge(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await BigBridgeApi.createSpanBridge(value);
        if (res) message.success('Thêm mới thành công');
      }
      getList();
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
    setTitleModal('Thêm mới nhịp cầu');
  };

  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setTitleModal('Thêm mới nhịp cầu');
  };

  const handleEdit = (record: any) => {
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa nhịp cầu');
  };

  const handleDelete = (record: { id: string, name: string }) => {
    setRecDelete({
      id: record.id,
      name: record.name
    })
    setOpenDeleteModal(true);
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await BigBridgeApi.deleteSpanBridge(recDelete.id, recBridge.id);
      if (res) message.success('Xóa thành công');
      getList();
    } catch (error: any) {
      message.error(`Xóa nhịp cầu thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  // const handleExport = async () => {
  //     setLoading(true);
  //     try {
  //         await BigBridgeApi.exportExcel(querySearch);
  //         message.success('Kết xuất danh sách nhịp cầu thành công!');
  //         setLoading(false);
  //     } catch (error: any) {
  //         console.log('error', error);
  //         message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
  //         setLoading(false);
  //     }
  // };

  useEffect(() => {
    if (open) {
      getList()
    }
  }, [open]);
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '10%',
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      width: '25%',
    },
    {
      title: 'Khoảng cách so với Km0(m)',
      dataIndex: 'distanceFromKm0',
      align: 'center',
      width: '25%'
    },
    {
      title: 'Chiều dài',
      dataIndex: 'length',
      align: 'center',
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


    <Drawer title={title} open={open} onClose={onCancel} width='82%'>
      <Form layout='vertical'>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col span={24} className='flex justify-end'>
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd} disabled={!permission.ADD}>
                  Thêm mới
                </Button>
              </div>
            </Col>
          </Row>
          <FlexTable
            columns={columns}
            dataSource={listData?.content?.map((e: any, index: any) => ({
              ...e,
              stt: index + 1 + query.page * query.size,
            }))}
            pagination={false}
            loading={loading}
          />
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
            recBridge={recBridge}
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
    </Drawer>
  );

}
