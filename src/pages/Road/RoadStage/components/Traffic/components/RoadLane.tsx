import React, { useEffect, useState } from 'react';
import { Form, MenuProps, ModalProps, Row, Typography, message } from 'antd';
import { Col } from 'antd/lib';
import { Button, Container, FieldSet, FlexTable, Input, Modal, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { RoadLane as RoadLaneApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { optionDirectionLaneType, optionLaneTypes } from '../config';

interface RoadLane extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  children?: React.ReactNode;
  trafficId: any;
}

export const RoadLane: React.FC<RoadLane> = ({ open, onCancel, title, disabled, trafficId }) => {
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
  const [titleModal, setTitleModal] = useState<string>('Thêm mới làn đường');

  const handleCancel = () => {
    formCreate.resetFields();
    setTitleModal('Thêm mới đường cấm');
    setValueForms(null);
  };

  const handleDialog = (title: string, actionType: 'add' | 'edit', record?: any) => {
    if (actionType === 'add') {
      setValueForms({ distanceId: record });
    } else if (record) {
      getDetail(record.id);
    }
  };

  const handleEdit = (record: any) => handleDialog('Cập nhật làn đường', 'edit', record);
  const handleDelete = (record: any) => {
    setOpenDeleteDialog(true);
    setRecDelete({
      id: record.id,
      code: record.laneTypeName
    });
  };

  const getList = async (params: any) => {
    try {
      const res = await RoadLaneApi.search(params);
      setListData(res.data);
    } catch (_) { }
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadLaneApi.getDetail(params);
      formCreate.setFieldsValue({ ...res.data });
      setValueForms(res.data);
    } catch (_) { }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await RoadLaneApi.deletes(recDelete.id);
      message.success('Xóa làn đường thành công');
      getList(query);
      setOpenDeleteDialog(false);
    } catch (error: any) {
      message.error(`Xóa làn đường thất bại: ${error?.response?.data?.errorDetail}`);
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
      trafficId: query?.trafficId,
      id: isUpdate ? valueForms.id : null,
      isRestrictedTime: formValues.isRestrictedTime ? 1 : 0
    };
    try {
      const res = isUpdate ? await RoadLaneApi.update(saveData) : await RoadLaneApi.create(saveData);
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
    { title: 'Làn đường số', dataIndex: 'laneNumber', align: 'right', width: '15%' },
    { title: 'Loại làn đường', dataIndex: 'laneTypeName', align: 'left', width: '45%' },
    { title: 'Vị trí', dataIndex: 'locationName', align: 'right', width: '15%' },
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

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='60%' cancelText='Hủy' footer={false}>
      <Container>
        <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 14, fontStyle: 'italic' }}>
          Hướng đánh số làn đường hai chiều là từ mép đường vào tim, đường một chiều hướng đánh từ trái sang phải
        </Typography.Text>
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
            <div className='flex flex-col  h-full p-2'>
              <Row gutter={[8, 8]}>
                <Col sm={4} className='px-2'>
                  <Input
                    style={{ marginBottom: '10px' }}
                    label='Làn đường số'
                    name='laneNumber'
                    placeholder='Nhập làn đường số'
                    type='number'
                    min={0}
                    rules={[
                      {
                        validator: (_, value) => {
                          if (!value || Number(value) >= 1) {
                            return Promise.resolve();
                          }
                          return Promise.reject(new Error('Làn đường số lớn hơn 0'));
                        }
                      }
                    ]}
                  ></Input>
                </Col>
                <Col sm={10} className='px-2'>
                  <Select
                    label='Loại làn đường'
                    placeholder='Chọn loại làn đường'
                    name='laneTypes'
                    allowClear={true}
                    showSearch={true}
                    options={optionLaneTypes}
                    required
                    keySearch='name'
                    mode='multiple'
                  ></Select>
                </Col>
                <Col sm={6} className='px-2'>
                  <Select
                    label='Vị trí'
                    placeholder='Chọn vị trí'
                    name='location'
                    allowClear={true}
                    showSearch={true}
                    options={optionDirectionLaneType}
                    required
                    keySearch='name'
                  ></Select>
                </Col>
                <Col span={4} className='flex justify-end'>
                  <Button
                    danger
                    type='primary'
                    htmlType='button'
                    className='m-2'
                    onClick={handleCancel}
                  >
                    Hủy
                  </Button>
                  <Button htmlType='button' type='primary' className='m-2' onClick={handleSubmit}>
                    Lưu
                  </Button>
                </Col>
              </Row>
            </div>
          </FieldSet>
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
