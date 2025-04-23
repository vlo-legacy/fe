import React, { useEffect, useState } from 'react';
import { Form, MenuProps, ModalProps, Row, message } from 'antd';
import { Col } from 'antd/lib';
import { TITTLE, typeModal } from '../../config';
import { ModalAdd } from './components/ModalAdd';
import { RoadLane } from './components/RoadLane';
import { RoadRestricted } from './components/RoadRestricted';
import { Button, Container, Drawer, FlexTable, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';
import { RoadDistanceTraffic } from '@/service/API';
import { defaultDate, formatToLocalDate } from '@/utilities/date';
import { PAGE_SIZE } from '@/utilities/pagination';

interface Traffic extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  children?: React.ReactNode;
  roadDistanceId: any;
}

export const Traffic: React.FC<Traffic> = ({ open, onCancel, title, disabled, roadDistanceId }) => {
  //============== State base =================
  const permission = usePermissionCheck();
  const [formCreate] = Form.useForm();
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE,
    distanceId: roadDistanceId
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [titleModal, setTitleModal] = useState('Thêm mới tổ chức giao thông');
  const [valueForms, setValueForms] = useState<any>(null);
  const [showModalType, setShowModalType] = useState<any>();
  const [openOtherDialog, setOpenOtherDialog] = useState<boolean>(false);
  const [tilteOtherModal, setTitleOtherModal] = useState<string>('');
  const [trafficId, setTrafficId] = useState<any>(null);

  const getList = async (params: any) => {
    try {
      const res = await RoadDistanceTraffic.search(params);
      setListData(res.data);
    } catch (_) {}
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadDistanceTraffic.getDetail(params);
      setValueForms(res.data);
    } catch (_) {}
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await RoadDistanceTraffic.deletes(formCreate.getFieldValue('id'));
      message.success('Xóa tổ chức giao thông thành công');
      getList(query);
      setOpenDeleteDialog(false);
      formCreate.resetFields();
    } catch (error: any) {
      message.error(`Xóa tổ chức giao thông thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };

  // ============ Function base ==========
  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const onCloseOtherDialog = () => {
    setOpenOtherDialog(false);
    setShowModalType('');
    setTrafficId(0);
  };

  const handleSubmit = async (value: any) => {
    setLoading(true);
    try {
      const res = value.id ? await RoadDistanceTraffic.update(value) : await RoadDistanceTraffic.create(value);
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

  const handleOther = (record: any, type: string) => {
    setShowModalType(type);
    setOpenOtherDialog(true);
    setTitleOtherModal(TITTLE[type]);
    setTrafficId(record.id);
  };

  const MODAL_TYPE: any = {
    [typeModal.roadLane]: RoadLane,
    [typeModal.roadRestricted]: RoadRestricted
  };
  const renderOptionsModal = () => {
    const DetailModal = MODAL_TYPE[showModalType];
    if (!DetailModal) return;
    const commonProps = {
      title: tilteOtherModal,
      onCancel: onCloseOtherDialog,
      open: openOtherDialog,
      disabled,
      trafficId,
      permission
    };
    return <DetailModal key={showModalType} {...commonProps} />;
  };

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: 1, onClick: () => handleEdit(record) },
    { label: 'Xóa', key: 2, onClick: () => handleDelete(record) },
    { label: 'Làn đường', key: 3, onClick: () => handleOther(record, typeModal.roadLane) },
    { label: 'Đường cấm', key: 4, onClick: () => handleOther(record, typeModal.roadRestricted) }
  ];

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Ngày áp dụng', dataIndex: 'startDate', align: 'center', width: '10%' },
    { title: 'Điểm đầu-Điểm cuối', dataIndex: 'name', align: 'left', width: '30%' },
    { title: 'Số làn đường', dataIndex: 'laneNumber', align: 'right', width: '15%' },
    { title: 'Phân làn đường', dataIndex: 'laneDivisionName', align: 'right', width: '30%' },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  // ============ useEffect Hook ==========
  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
    }
  }, [open]);

  useEffect(() => {
    getList(query);
  }, [query]);

  const handleDialog = (title: string, actionType: 'add' | 'edit', record?: any) => {
    setOpenDialog(true);
    setTitleModal(title);
    if (actionType === 'add') {
      setValueForms({ distanceId: record });
    } else if (record) {
      getDetail(record.id);
    }
  };

  const handleAdd = () => handleDialog('Thêm mới đoạn đường', 'add');
  const handleEdit = (record: any) => handleDialog('Cập nhật đoạn đường', 'edit', record);
  const handleDelete = (record: any) => {
    setOpenDeleteDialog(true);
    formCreate.setFieldsValue({ ...record });
  };

  return (
    <Drawer title={title} open={open} onClose={onCancel} width='82%'>
      <Container>
        <Form layout='vertical' form={formCreate}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd}>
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
              pagination={false}
              loading={loading}
            />
          </div>
        </Form>
        {openDialog && (
          <ModalAdd
            title={titleModal}
            onCancel={onCloseDialog}
            open={openDialog}
            handleSubmit={handleSubmit}
            setValueForm={valueForms}
            disabled={disabled}
            roadDistanceId={roadDistanceId}
          ></ModalAdd>
        )}
        <DeleteModalConfirm
          name={formCreate.getFieldValue('name')}
          open={openDeleteDialog}
          onCancel={() => setOpenDeleteDialog(false)}
          onConfirm={onDelete}
        ></DeleteModalConfirm>
        {renderOptionsModal()}
      </Container>
    </Drawer>
  );
};
