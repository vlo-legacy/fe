import React, { useEffect, useState } from 'react';
import { DeleteOutlined } from '@ant-design/icons';
import { Form, ModalProps, Row, Typography } from 'antd';
import { Col } from 'antd/lib';
import dayjs from 'dayjs';
import { MAX_LAYER } from '../config';
import { Button, DatePicker, FlexTable, Input, Modal, Select, Textarea } from '@/components/Atoms';
import { categoryUrlPath, statusRoadReview } from '@/constants/common';
import { validateCoordinates } from '@/constants/validateCommon';
import { RoadStageApi, RoadStatusApi } from '@/service/API';
import { formatToLocalDate } from '@/utilities/date';

interface ModalAddProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propRoadStage?: any;
  propTechnicalLevel?: any;
  propPlanningLevel?: any;
  propFaceRoadStructure?: any;
}

const ModalAdd: React.FC<ModalAddProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  propRoadStage,
  propTechnicalLevel,
  propPlanningLevel,
  propFaceRoadStructure
}) => {
  //============== State base =================
  const [formCreate] = Form.useForm();
  const [faceRoadStructure, setFaceRoadStructure] = useState<any[]>([]);
  const [technicalLevel, setTechnicalLevel] = useState<any[]>([]);
  const [planningLevel, setPlanningLevel] = useState<any[]>([]);
  const [roadStage, setRoadStage] = useState<any[]>([]);
  // ============ Function base ==========

  const [listData, setlistData] = useState<any>([]);

  const handleAddLayer = (layerOption: number) => {
    const arrTable = [];
    const updatedFields = formCreate.getFieldsValue();
    for (let i = 1; i <= layerOption; i++) {
      if (layerOption <= MAX_LAYER) {
        arrTable.push({ id: i, layerName: `Lớp ${i}` });
      } else updatedFields[`layer${i}`] = null;
    }
    setlistData(arrTable);
    formCreate.setFieldsValue(updatedFields);
  };

  const handleDeleteLayer = (record: any) => {
    const arrTable = listData
      .filter((x: { id: any }) => x.id !== record.id)
      .map((x: { id: any }) => {
        if (x.id > record.id) {
          const newId = x.id - 1;
          formCreate.setFieldValue(`layer${newId}`, formCreate.getFieldValue(`layer${x.id}`));
          formCreate.setFieldValue(`layer${x.id}`, null);
          return { ...x, id: newId, layerName: `Lớp ${newId}` };
        }
        return x;
      });
    formCreate.setFieldValue('layerOption', arrTable.length);
    setlistData(arrTable);
  };

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    const swapDate = values?.startDate ? formatToLocalDate(values?.startDate) : null;
    try {
      await formCreate.validateFields();
      const saveData = {
        ...values,
        id: setValueForm.id || null,
        startDate: values.startDate ? values.startDate.format('DD/MM/YYYY') : null,
        distanceId: Number(values.distanceId),
        technicalLevelId: Number(values.technicalLevelId),
        planningLevelId: Number(values.planningLevelId),
        statusReviewId: Number(values.statusReviewId),
        range: values.range ? Number(values.range) : null,
        longs: values.longs ? Number(values.longs) : null,
        faceWidth: values.faceWidth ? Number(values.faceWidth) : null,
        roadbedWidth: values.roadbedWidth ? Number(values.roadbedWidth) : null,
        laneNumber: values.laneNumber ? Number(values.laneNumber) : null,
        cost: values.cost ? Number(values.cost) : null,
        itinerary: values.itinerary?.trim() || null,
        startPoint: values.startPoint?.trim() || null,
        endPoint: values.endPoint?.trim() || null,
        coordinates: values.coordinates?.trim() || null,
        note: values.note?.trim() || null
      };
      handleSubmit(saveData, isContinue);
    } catch (error) { }
  };

  const getRoadCategory = async (params: { page: number; size: number }, key: string, contextPath: string) => {
    try {
      const res = await RoadStatusApi.getListCategory(params, contextPath);
      switch (key) {
        case 'faceRoadStructure':
          setFaceRoadStructure(res.data.content);
          break;
        case 'planningLevel':
          setPlanningLevel(res.data.content);
          break;
        case 'technicallevel':
          setTechnicalLevel(res.data.content);
          break;
        default:
          return;
      }
    } catch (_) { }
  };

  const getRoadStage = async (params: any) => {
    try {
      const res = await RoadStageApi.getList(params);
      setRoadStage(res.data.content);
    } catch (_) { }
  };

  useEffect(() => {
    if (propRoadStage) {
      setRoadStage(propRoadStage);
    } else {
      getRoadStage({ page: 0, size: 100 });
    }
    if (propTechnicalLevel) {
      setTechnicalLevel(propTechnicalLevel);
    } else {
      getRoadCategory({ page: 0, size: 99999 }, 'technicallevel', categoryUrlPath.technicallevel);
    }
    if (propFaceRoadStructure) {
      setFaceRoadStructure(propFaceRoadStructure);
    } else {
      getRoadCategory({ page: 0, size: 99999 }, 'faceRoadStructure', categoryUrlPath.faceRoadStructure);
    }
    if (propPlanningLevel) {
      setPlanningLevel(propPlanningLevel);
    } else {
      getRoadCategory({ page: 0, size: 99999 }, 'planningLevel', categoryUrlPath.planningLevel);
    }
  }, []);

  // ============ useEffect Hook ==========
  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (setValueForm) {
      const arrLayer = Object.keys(setValueForm).filter((x) => x.includes('layer') && setValueForm[x] !== null);
      formCreate.setFieldsValue({
        ...setValueForm,
        startDate: setValueForm.startDate ? dayjs(setValueForm.startDate, 'DD/MM/YYYY') : null,
        layerOption: arrLayer.length
      });
      handleAddLayer(arrLayer.length);
    }
  }, [setValueForm]);

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center', width: '10%' },
    { title: 'Lớp', dataIndex: 'layerName', align: 'left', width: '30%' },
    {
      title: 'Giá trị lớp',
      dataIndex: 'layerValue',
      align: 'left',
      width: '60%',
      render: (text: any, record: any) => (
        <Select
          key={record.id}
          label=''
          placeholder='Chọn giá trị'
          name={`layer${record?.id}`}
          allowClear={true}
          showSearch={true}
          options={faceRoadStructure}
          fieldNames={{
            value: 'id',
            label: 'name'
          }}
          style={{ width: '100%' }}
          required
          rules={[{ required: true, message: `Không được để trống giá trị hoặc xóa lớp này` }]}
        />
      )
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => (
        <div className='flex justify-center'>
          <Button permissionKey='1' icon={<DeleteOutlined />} onClick={() => handleDeleteLayer(record)}></Button>
        </div>
      )
    }
  ];

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='40%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Select
                label='Đoạn đường'
                placeholder='Chọn đoạn đường'
                name='distanceId'
                allowClear={true}
                showSearch={true}
                options={roadStage}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                required
                rules={[{ required: true, message: `Đoạn đường bắt buộc` }]}
                disabled={formCreate.getFieldValue('id')}
              ></Select>
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Chiều rộng nền đường (m)'
                name='roadbedWidth'
                placeholder='Nhập chiều nền mặt đường'
                type='number'
                rules={[
                  {
                    validator: (_, value) => {
                      if (!value || Number(value) >= 1) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Chiều rộng nền đường phải lớn hơn hoặc bằng 1'));
                    }
                  }
                ]}
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <DatePicker
                label='Ngày bắt đầu sử dụng'
                name='startDate'
                required
                rules={[
                  {
                    required: true,
                    message: `Ngày bắt đầu sử dụng bắt buộc`
                  }
                ]}
              ></DatePicker>
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Chiều rộng mặt đường (m)'
                name='faceWidth'
                placeholder='Nhập chiều rộng mặt đường'
                type='number'
                rules={[
                  {
                    validator: (_, value) => {
                      if (!value || Number(value) >= 1) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Chiều rộng nền đường phải lớn hơn hoặc bằng 1'));
                    }
                  }
                ]}
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Khoảng cách so với KM0 (m)'
                name='range'
                placeholder='Nhập khoảng cách so với KM0 (m)'
                type='number'
                required
                rules={[{ required: true, message: `Khoảng cách so với KM0 bắt buộc` }]}
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Số làn đường'
                name='laneNumber'
                placeholder='Nhập số làn đường'
                type='number'
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Chiều dài (m)'
                name='longs'
                placeholder='Nhập chiều dài (m)'
                type='number'
                required
                rules={[
                  { required: true, message: 'Không được bỏ trống' },
                  {
                    validator: (_, value) => {
                      if (!value || Number(value) >= 1) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Chiều dài phải lớn hơn hoặc bằng 1'));
                    }
                  }
                ]}
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Select
                label='Cấp kỹ thuật'
                placeholder='Chọn cấp kỹ thuật'
                name='technicalLevelId'
                allowClear={true}
                showSearch={true}
                options={technicalLevel}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              ></Select>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Lý trình'
                name='itinerary'
                placeholder='Nhập lý trình'
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Select
                style={{ marginBottom: '7px' }}
                label='Cấp quy hoạch'
                placeholder='Chọn cấp quy hoạch'
                name='planningLevelId'
                allowClear={true}
                showSearch={true}
                options={planningLevel}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              ></Select>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Điểm đầu'
                name='startPoint'
                placeholder='Nhập điểm đầu'
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Select
                style={{ marginBottom: '7px' }}
                label='Đánh giá tình trạng'
                placeholder='Chọn đánh giá tình trạng'
                name='statusReviewId'
                allowClear={true}
                showSearch={true}
                options={statusRoadReview}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              ></Select>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Điểm cuối'
                name='endPoint'
                placeholder='Nhập điểm cuối'
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Giá trị (đồng)'
                name='cost'
                placeholder='Nhập giá trị (đồng)'
                type='number'
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Textarea
                name='coordinates'
                label='Tọa độ'
                placeholder='Nhập tọa độ'
                style={{ height: 100, resize: 'none' }}
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
              ></Textarea>
            </Col>
            <Col sm={12} className='px-2'>
              <Textarea
                name='note'
                label='Ghi chú'
                placeholder='Nhập ghi chú'
                style={{ height: 100, resize: 'none' }}
                rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
              ></Textarea>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 14 }}>
                Kết cấu mặt đường (lớp 1 là lớp trên cùng)
              </Typography.Text>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                placeholder='Chọn số lượng lớp'
                name='layerOption'
                type='number'
                min={1}
                max={MAX_LAYER}
                onChange={(value) => handleAddLayer(Number(value))}
                allowClear={false}
                required={false}
                rules={[
                  {
                    pattern: /^[0-6]$/,
                    message: 'Số lớp phải nằm trong khoảng từ 0 đến 6',
                    whitespace: true
                  }
                ]}
                label={''}
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <FlexTable
              rowKey={(record, index) => `${record.id}${index}`}
              columns={columns}
              dataSource={listData.map((e: any, index: number) => ({
                ...e,
                key: index + 1
              }))}
              pagination={false}
              scroll={{ x: 'max-content' }}
            />
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
export default ModalAdd;
