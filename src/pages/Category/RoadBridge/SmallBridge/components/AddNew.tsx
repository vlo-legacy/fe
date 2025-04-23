import React, { useEffect } from 'react';
import { Col, Form, Row, Tree, TreeDataNode } from 'antd';
// import TableFakeSelect from '../../NhomQuyen/components/TableFakeSelect';
import { Button, Input, Modal, Textarea, Select } from '@/components/Atoms';
import Tabs from '@/components/Atoms/Tabs';

interface AddNewProps {
    open: boolean;
    onCancel: () => void;
    title: string;
    disabled?: boolean;
    handleSubmit: (values: any, isContinue: boolean) => void;
    setValueForm?: any;
    children?: React.ReactNode;
}

export const AddNew: React.FC<AddNewProps> = ({
    open,
    onCancel,
    title,
    disabled,
    handleSubmit,
    setValueForm
}) => {
    const [formCreate] = Form.useForm();

    const onFinish = (values: any, isContinue: boolean) => {
        handleSubmit(values, isContinue);
        formCreate.resetFields();
    };

    useEffect(() => {
        if (setValueForm) {
            formCreate.setFieldsValue(setValueForm);
        } else {
            formCreate.resetFields();
        }
    }, [setValueForm]);

    return (
        <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' footer={null}>
            <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
                <div
                    className='flex flex-col gap-2 p-2'
                >
                    <Row gutter={10}>
                        <Col span={24}>
                            <Input
                                label='Tên'
                                name='name'
                                rules={[{ required: true, message: 'Tên cầu nhỏ bắt buộc' }]}
                                placeholder='Nhập tên'
                                required
                            ></Input>
                        </Col>
                    </Row>
                    <Row gutter={10}>
                        <Col span={24}>
                            <Select
                                label='Theo chiều'
                                name='typeObject'
                                // options={selectOptionStatus}
                                options={[]}
                                allowClear={true}
                                showSearch={true}
                            // required
                            />
                        </Col>
                    </Row>
                    <Row gutter={10}>
                        <Col span={24}>
                            <Textarea label='Mô tả' name='description' rows={4} placeholder='Nhập mô tả'></Textarea>
                        </Col>
                    </Row>
                </div>
                {!disabled && (
                    <Row justify='center' style={{ marginTop: '1rem' }}>
                        <Col span={3} style={{ marginRight: '10px' }}>
                            <div className='flex justify-end'>
                                <Button type='primary' htmlType='submit' onClick={() => formCreate.submit()}>
                                    Lưu
                                </Button>
                            </div>
                        </Col>
                        <Col span={3}>
                            <div className='flex justify-start'>
                                <Button danger type='primary' onClick={onCancel}>
                                    Hủy
                                </Button>
                            </div>
                        </Col>
                    </Row>
                )}
            </Form>
        </Modal>
    );
};
