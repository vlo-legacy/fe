import React, { useEffect } from 'react';
import { Form, ModalProps, Row } from 'antd';
import { Col } from 'antd/lib';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks';

interface ModalAdd extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
}

const ModalAdd: React.FC<ModalAdd> = ({ open, onCancel, title, disabled, handleSubmit, setValueForm }) => {
  //============== State base =================
  const [formCreate] = Form.useForm();
  const [categoryRoadType] = useDanhMuc([DanhMucEnums.RoadType]);
  // ============ Function base ==========
  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = (values: any, isContinue: boolean) => {
    formCreate.validateFields().then(() => {
      const saveData = {
        ...values,
        id: setValueForm?.id || null,
        roadTypeId: values.roadType
      };

      handleSubmit(saveData, isContinue);
    });
  };

  // Loading......................

  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue(setValueForm);
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width='500px'
      cancelText='Hủy'
      onOk={() => formCreate.submit()}
    >
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <Input
                required={true}
                label='Tên'
                name='name'
                placeholder='Nhập tên'
                rules={[
                  { required: true, message: `Tên tuyến đường bắt buộc` },
                  { max: 500, message: 'Không vượt quá 500 ký tự' }
                ]}
              ></Input>
            </Col>
          </Row>
          <Col sm={24} className='px-1'>
            <Select
              label='Loại đường'
              placeholder='Chọn loại đường'
              name='roadType'
              allowClear={true}
              showSearch={true}
              options={categoryRoadType}
              required
              fieldNames={{
                value: 'id',
                label: 'name'
              }}
              rules={[{ required: true, message: `Loại đường bắt buộc` }]}
            ></Select>
          </Col>
          {setValueForm && setValueForm.id && (
            <Col sm={24} className='px-2'>
              <Input label='Chiều dài' name='roadLong' placeholder='' disabled={true}></Input>
            </Col>
          )}
          <Col sm={24} className='px-1'>
            <Textarea
              name='description'
              label='Mô tả'
              placeholder='Nhập mô tả'
              style={{ height: 120, resize: 'none' }}
              rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
            ></Textarea>
          </Col>
        </div>
      </Form>
    </Modal>
  );
};
export default ModalAdd;
