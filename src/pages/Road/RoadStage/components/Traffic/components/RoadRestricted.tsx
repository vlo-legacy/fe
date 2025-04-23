import React, { useEffect, useState } from 'react';
import { Form, MenuProps, ModalProps, Row, Typography, message } from 'antd';
import { Col } from 'antd/lib';
import { optionDirectionRoadType, optionRestrictedRoadType } from '../config';
import {
  Button,
  Container,
  FieldSet,
  FlexTable,
  Input,
  Modal,
  Select,
  TableAction,
  Textarea
} from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { RoadRestricted as RoadRestrictedApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

interface RoadRestricted extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  children?: React.ReactNode;
  trafficId: any;
}

export const RoadRestricted: React.FC<RoadRestricted> = ({ open, onCancel, title, disabled, trafficId }) => {
  //============== State base =================

  const [formCreate] = Form.useForm();
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE,
    trafficId: trafficId
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [recDelete, setRecDelete] = useState<any>({});
  const [titleModal, setTitleModal] = useState<string>('Thêm mới đường cấm');

  const getList = async (params: any) => {
    try {
      const res = await RoadRestrictedApi.search(params);
      setListData(res.data);
    } catch (_) {}
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadRestrictedApi.getDetail(params);
      formCreate.setFieldsValue({ ...res.data });
      setValueForms(res.data);
    } catch (_) {}
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await RoadRestrictedApi.deletes(recDelete.id);
      message.success('Xóa đường cấm thành công');
      getList(query);
      setOpenDeleteDialog(false);
    } catch (error: any) {
      message.error(`Xóa đường cấm thất bại: ${error?.response?.data?.errorDetail}`);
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

  const handleSubmit = async () => {
    setLoading(true);
    const formValues = formCreate.getFieldsValue();
    const isUpdate = Boolean(valueForms?.id);
    const saveData = {
      ...formValues,
      roadDistanceTrafficId: query?.trafficId,
      id: isUpdate ? valueForms.id : null,
      isRestrictedTime: formValues.isRestrictedTime ? 1 : 0
    };
    try {
      const res = isUpdate ? await RoadRestrictedApi.update(saveData) : await RoadRestrictedApi.create(saveData);
      if (res) {
        message.success(`${isUpdate ? 'Cập nhật' : 'Thêm mới'} thành công`);
        getList(query);
        formCreate.resetFields();
      }
    } catch (error: any) {
      const errorMsg = error?.response?.data?.errorDetail || 'Lỗi không xác định';
      message.error(`${isUpdate ? 'Cập nhật' : 'Thêm mới'} thất bại: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: 1, onClick: () => handleEdit(record) },
    { label: 'Xóa', key: 2, onClick: () => handleDelete(record) }
  ];

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Loại đường cấm', dataIndex: 'restrictedName', align: 'left', width: '50%' },
    { title: 'Hướng cấm', dataIndex: 'restrictedDirectionName', align: 'left', width: '20%' },
    { title: 'Là đường cấm theo giờ', dataIndex: 'restrictedTimeName', align: 'left', width: '15%' },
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
    setTitleModal(title);
    if (actionType === 'add') {
      setValueForms({ distanceId: record });
    } else if (record) {
      getDetail(record.id);
    }
  };

  const handleCancel = () => {
    formCreate.resetFields();
    setTitleModal('Thêm mới đường cấm');
    setValueForms(null);
  };

  const handleEdit = (record: any) => handleDialog('Cập nhật đường cấm', 'edit', record);
  const handleDelete = (record: any) => {
    setOpenDeleteDialog(true);
    setRecDelete({
      id: record.id,
      code: record.restrictedName
    });
  };

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='60%' cancelText='Hủy' footer={false}>
      <Container>
        <Form layout='vertical' form={formCreate}>
          <FieldSet
            title={
              <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 14, marginTop: 20 }}>
                {titleModal}
              </Typography.Text>
            }
            className='border border-gray-300 p-2 rounded-md ml-2 mr-2'
            style={{ marginBottom: 5 }}
          >
            <Row gutter={[8, 8]}>
              <Col sm={6} className='px-2'>
                <Select
                  label='Loại đường cấm'
                  placeholder='Loại đường cấm'
                  name='restrictedType'
                  allowClear={true}
                  showSearch={true}
                  options={optionRestrictedRoadType}
                  required
                  keySearch='name'
                ></Select>
              </Col>
              <Col sm={6} className='px-2'>
                <Select
                  label='Hướng cấm'
                  placeholder='Chọn hướng cấm'
                  name='restrictedDirection'
                  allowClear={true}
                  showSearch={true}
                  options={optionDirectionRoadType}
                  required
                  keySearch='name'
                ></Select>
              </Col>
              <Col sm={6} className='px-2'>
                <Input
                  style={{ marginBottom: '10px' }}
                  label='Tải trọng'
                  name='weightLimit'
                  placeholder='Nhập tải trọng'
                  rules={[{ max: 100, message: 'Không vượt quá 100 ký tự' }]}
                ></Input>
              </Col>
              <Col span={6} className='px-2'>
                <Checkbox
                  style={{ marginTop: 10, resize: 'none' }}
                  name='isRestrictedTime'
                  label='Là đường cấm theo giờ'
                ></Checkbox>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col sm={18} className='px-2'>
                <Textarea
                  name='note'
                  label='Ghi chú'
                  placeholder='Nhập ghi chú'
                  style={{ height: 60, resize: 'none' }}
                  rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
                ></Textarea>
              </Col>
              <Col span={6} className='flex justify-end'>
                <Button
                  danger
                  type='primary'
                  style={{ top: 30, resize: 'none' }}
                  htmlType='button'
                  className='m-2'
                  onClick={handleCancel}
                >
                  Hủy
                </Button>
                <Button
                  style={{ top: 30, resize: 'none' }}
                  htmlType='button'
                  type='primary'
                  className='m-2'
                  onClick={handleSubmit}
                >
                  Lưu
                </Button>
              </Col>
            </Row>
          </FieldSet>
          <div className='px-2'>
            <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 14 }}>
              Danh sách đường cấm
            </Typography.Text>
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
              rowClassName={(record, index) =>
                record?.id === valueForms?.id ? 'highlight-row' : index % 2 === 0 ? 'even-row' : 'odd-row'
              }
            />
          </div>
        </Form>
        <DeleteModalConfirm
          name={recDelete.code}
          open={openDeleteDialog}
          onCancel={() => setOpenDeleteDialog(false)}
          onConfirm={onDelete}
        ></DeleteModalConfirm>
      </Container>
    </Modal>
  );
};
