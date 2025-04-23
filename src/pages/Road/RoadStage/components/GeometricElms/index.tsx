import React, { useEffect, useState } from 'react';
import { Form, MenuProps, ModalProps, Row, message } from 'antd';
import { Col } from 'antd/lib';
import { TITTLE } from '../../config';
import { ModalAdd } from './components/ModalAdd';
import { Button, Container, Drawer, FlexTable, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { GeometricElmsApi } from '@/service/API';
import { actionCode, isUpdate } from '@/utilities/actions';
import { PAGE_SIZE } from '@/utilities/pagination';

interface MyProps extends ModalProps {
  permission?: any;
  onCancel: () => void;
  disabled?: boolean;
  roadDistanceId: any;
}

export const GeometricElms: React.FC<MyProps> = ({ open, onCancel, title, disabled, roadDistanceId, permission }) => {
  const [formCreate] = Form.useForm();
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [titleModal, setTitleModal] = useState('');
  const [detailData, setDetailData] = useState<any>(null);

  const getList = async (params: { page: number; size: number }) => {
    try {
      setLoading(true);
      const res = await GeometricElmsApi.search(params);
      setListData(res.data);
      setLoading(false);
    } catch (_) {
      setLoading(false);
    }
  };

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSave = async (value: any) => {
    setLoading(true);
    try {
      const res = value.id ? await GeometricElmsApi.update(value) : await GeometricElmsApi.create(value);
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

  const handleCancelDetete = () => {
    setDetailData({});
    setOpenDeleteDialog(false);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      if (detailData?.id > 0) {
        await GeometricElmsApi.deleteOne(detailData?.id);
      }
      setOpenDeleteDialog(false);
      getList(query);
      message.success(`Xóa ${TITTLE.geometric.toLowerCase()} thành công!`);
      setLoading(false);
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error(`Xóa ${TITTLE.geometric.toLowerCase()} thất bại: ` + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const menuItems = (record: any): MenuProps['items'] => [
    {
      label: 'Cập nhật',
      key: BUTTON_KEY.EDIT,
      onClick: () => setAction(actionCode.UPDATE, record),
      disabled: !permission.EDIT
    },
    {
      label: 'Xóa',
      key: BUTTON_KEY.DEL,
      onClick: () => setAction(actionCode.DELETE, record),
      disabled: !permission.DELETE
    }
  ];

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Khoảng cách so với Km0 (m)', dataIndex: 'range', align: 'right', width: '25%' },
    { title: 'Chiều dài (m)', dataIndex: 'longs', align: 'right', width: '25%' },
    { title: 'Bán kính cong (R)', dataIndex: 'curveRadius', align: 'right', width: '25%' },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    getList(query);
  }, [query]);

  const setAction = async (act: string, data: any) => {
    try {
      let _detail;
      if (isUpdate(act)) {
        const resDetail = await GeometricElmsApi.getDetail(data?.id);
        if (resDetail?.data) {
          _detail = resDetail?.data;
        }
      } else {
        _detail = data;
      }
      if (actionCode.CREATE === act) {
        setDetailData(null);
        setOpenDialog(true);
        setTitleModal('Thêm mới '.concat(TITTLE.geometric.toLowerCase()));
      } else if (actionCode.DELETE === act) {
        setDetailData({ ...data });
        setOpenDeleteDialog(true);
      } else {
        setDetailData({
          ..._detail
        });
        setOpenDialog(true);
        setTitleModal('Cập nhật '.concat(TITTLE.geometric.toLowerCase()));
      }
    } catch (error: any) {
      console.log('error', error?.response?.data);
      message.error(`Lấy thông tin ${TITTLE.geometric} thất bại: ` + error?.response?.data?.errorDetail);
    }
  };

  return (
    <Drawer title={title} open={open} onClose={onCancel} width='82%'>
      <Container>
        <Form layout='vertical' form={formCreate} disabled={disabled}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button
                  htmlType='button'
                  type='primary'
                  className='m-2'
                  onClick={() => setAction(actionCode.CREATE, null)}
                  disabled={!permission.ADD}
                >
                  Thêm mới
                </Button>
              </Col>
            </Row>
          </div>
          <div className='px-2'>
            <FlexTable
              height={'calc(100vh - 255px)'}
              rowKey={(record, index) => `${record.id}${index}`}
              columns={columns}
              dataSource={listData?.content?.map((e, index) => ({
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
        {openDialog && (
          <ModalAdd
            title={titleModal}
            onCancel={onCloseDialog}
            open={openDialog}
            handleSubmit={handleSave}
            setValueForm={detailData}
            disabled={disabled}
            roadDistanceId={roadDistanceId}
          ></ModalAdd>
        )}
        <DeleteModalConfirm
          open={openDeleteDialog}
          onCancel={() => handleCancelDetete()}
          onConfirm={() => handleDelete()}
          name={detailData?.range}
        ></DeleteModalConfirm>
      </Container>
    </Drawer>
  );
};

function handleDelete(record: any): void {
  throw new Error('Function not implemented.');
}
