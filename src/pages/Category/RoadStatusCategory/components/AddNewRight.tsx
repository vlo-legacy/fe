import React, { useEffect, useState } from 'react';
import { Col, Form, Radio, Row, Space, Tree, TreeDataNode } from 'antd';
import { Button, Input, Modal, Select, Textarea } from '@/components/Atoms';

interface AddNewRightProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  propOptionRoadLevel: any;
  propOptionRoadStep: any;
}

export const AddNewRight: React.FC<AddNewRightProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  propOptionRoadLevel,
  propOptionRoadStep
}) => {
  const [formCreate] = Form.useForm();
  const [radioValue, setRadioValue] = useState<number>(0); // Default value is 1

  const onChange = (e: any) => {
    setRadioValue(e.target.value);
  };

  const onFinish = (values: any, isContinue: boolean) => {
    const saveData = { ...values, id: setValueForm.id || null, isText: radioValue };
    handleSubmit(saveData, isContinue);
    formCreate.resetFields();
  };

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue(setValueForm);
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
      setRadioValue(0);
    }
  }, [open]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10}>
            <Radio.Group onChange={onChange} value={radioValue}>
              <Radio value={0}>Chọn từ danh mục</Radio>
              <Radio value={1}>Thêm nhanh danh mục</Radio>
              {/* {typeAction != 'edit' && <Radio value={2}>Thêm nhanh danh mục</Radio>} */}
            </Radio.Group>
          </Row>
          {radioValue == 0 ? (
            <>
              <Row gutter={10}>
                <Col span={24}>
                  <Select
                    label={'Cấp đường'}
                    placeholder={`Chọn cấp đường`}
                    name='levelId'
                    allowClear={true}
                    showSearch={true}
                    options={propOptionRoadLevel}
                    required
                    fieldNames={{
                      value: 'id',
                      label: 'name'
                    }}
                  ></Select>
                </Col>
              </Row>
              <Row gutter={10}>
                <Col span={24}>
                  <Select
                    label={'Bậc đường'}
                    placeholder={`Chọn bậc đường`}
                    name='stepId'
                    allowClear={true}
                    showSearch={true}
                    options={propOptionRoadStep}
                    required
                    fieldNames={{
                      value: 'id',
                      label: 'name'
                    }}
                  ></Select>
                </Col>
              </Row>
            </>
          ) : (
            <>
              <Row gutter={10}>
                <Col span={24}>
                  <Input
                    label='Cấp đường'
                    name='levelName'
                    rules={[{ required: true, message: 'Tên cấp đường bắt buộc' }]}
                    placeholder='Nhập tên'
                    required
                  ></Input>
                </Col>
              </Row>
              <Row gutter={10}>
                <Col span={24}>
                  <Input
                    label='Bậc đường'
                    name='stepName'
                    rules={[{ required: true, message: 'Tên bậc đường bắt buộc' }]}
                    placeholder='Nhập tên'
                    required
                  ></Input>
                </Col>
              </Row>
            </>
          )}
        </div>
      </Form>
    </Modal>
  );
};
