import React, { useEffect } from 'react';
import { Col, Form, Row, Tree, TreeDataNode } from 'antd';
// import TableFakeSelect from '../../NhomQuyen/components/TableFakeSelect';
import { Button, Input, Modal, Textarea, DatePicker, Select } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';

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
        <Modal title={title} open={open} onCancel={onCancel} width='50%' cancelText='Hủy' footer={null}>
            <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
                <div
                    className='flex flex-col gap-2 p-2'
                >
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <DatePicker
                                label='Ngày áp dụng'
                                name='applicationDate'
                                placeholder='dd/mm/yyyy'
                                picker='year'
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <DatePicker
                                label='Ngày kết thúc'
                                name='endDate'
                                placeholder='dd/mm/yyyy'
                                picker='year'
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Select
                                label='Loại đối tượng'
                                name='typeObject'
                                // options={selectOptionStatus}
                                options={[]}
                                allowClear={true}
                                showSearch={true}
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Tên đối tượng'
                                name='nameObject'
                                placeholder=''
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={10}>
                        <Col span={24}>
                            <Input label='Đơn vị quản lý' name='managementUnit' disabled />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Khoảng cách so với Km0(m)'
                                name='distanceKm0'
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Khoảng cách mép đường(m)'
                                name='distanceRoadEdge'
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input label='Tọa độ' name='coordinates' />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Select
                                label='Loại gồ giảm tốc'
                                name='typeTrafficBump'
                                // options={selectOptionStatus}
                                options={[]}
                                allowClear={true}
                                showSearch={true}
                                placeholder='Chọn loại gồ giảm tốc'
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Chiều dài(m)'
                                name='lengthM'
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Chiều rộng(m)'
                                name='widthM'
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Chiều cao lớn nhất tính từ mặt đường(m)'
                                name='heightM'
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input
                                label='Số lượng(cái)'
                                name='quantity'
                                placeholder='Áp dụng với gồ giảm tốc có thể thu hồi'
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Select
                                label='Tình trạng'
                                name='status'
                                // options={selectOptionStatus}
                                options={[]}
                                allowClear={true}
                                showSearch={true}
                                placeholder='Chọn tình trạng'
                                required
                            />
                        </Col>
                        <Col xxl={12} xl={12} sm={12}>
                            <Input label='Giá trị(đồng)' name='vnd' placeholder='Nhập giá trị (đồng)' />
                        </Col>
                    </Row>
                    <Row gutter={10}>
                        <Col span={24}>
                            <Textarea
                                label='Mô tả'
                                name='description'
                                placeholder='Nhập mô tả'
                            />
                        </Col>
                    </Row>
                </div>
                {!disabled && (
                    <Row justify='center' style={{ marginTop: '1rem' }}>
                        <Col span={3} style={{ marginRight: '10px' }}>
                            <div className='flex justify-end'>
                                <Button type='primary' htmlType='submit'>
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
