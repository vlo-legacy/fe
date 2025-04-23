import React, { useEffect, useState } from 'react';
import { Col, Form, Row, Space, Upload, Image, Button, message } from 'antd';
import { Input, Modal, Textarea, Select, DatePicker } from '@/components/Atoms';
import { UploadOutlined } from '@ant-design/icons';
import { TypeSign, ShapeSign } from '@/constants/common';
import { categoryHttp } from '@/service';
import axios from 'axios';
interface AddNewProps {
    open: boolean;
    onCancel: () => void;
    title: string;
    disabled?: boolean;
    handleSubmit: (values: any, fileList: any) => void;
    setValueForm?: any;
    children?: React.ReactNode;
    typeAction: string;
}

export const AddNew: React.FC<AddNewProps> = ({
    open,
    onCancel,
    title,
    disabled,
    handleSubmit,
    setValueForm,
    typeAction
}) => {
    const [formCreate] = Form.useForm();
    const [fileList, setFileList] = useState<any>([]);

    const handleChange = async (info: any) => {
        const newFileList = info.fileList
        const file = info.file
        setFileList(newFileList);
    };

    const onFinish = (values: any,) => {
        if (typeAction == 'edit') {
            const saveData = { ...values, id: setValueForm.id, parentCode: setValueForm.parentCode };
            handleSubmit(saveData, fileList);
        } else {
            handleSubmit(values, fileList);
        }
    };

    const beforeUpload = (file: any) => {
        const isImage = file.type === 'image/jpeg' || file.type === 'image/png';
        if (!isImage) {
            message.error('Chỉ được tải lên các file ảnh định dạng JPEG hoặc PNG!');
            return Upload.LIST_IGNORE;
        }

        const isLt5MB = file.size / 1024 / 1024 < 5;
        if (!isLt5MB) {
            message.error('File phải có kích thước nhỏ hơn 5MB!');
            return Upload.LIST_IGNORE;
        }
        return true;
    };

    const setImageDetail = (values: any) => {
        const urlImg = `${import.meta.env.VITE_CATEGORY_API_URL}/v1/minio/file?filePath=${values}`
        var nameImg = values.split('/').pop()
        axios.get(urlImg, { responseType: 'blob' })
            .then((response) => {
                const blob = response.data;
                const file = new File([blob], nameImg, { type: 'image/jpeg' });
                setFileList([{
                    uid: '-1',
                    name: nameImg,
                    status: 'done',
                    url: urlImg,
                    originFileObj: file,
                }]);
            })
            .catch((error) => {
                console.error('Lỗi khi tải ảnh:', error);
            });
    };

    useEffect(() => {
        if (setValueForm) {
            formCreate.setFieldsValue(setValueForm);
            if (setValueForm.image) {
                setImageDetail(setValueForm.image)
            }
        } else {
            formCreate.resetFields();
        }
    }, [setValueForm]);

    useEffect(() => {
        if (!open) {
            formCreate.resetFields();
            setFileList([])
        }
    }, [open]);

    return (
        <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
            <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
                <div
                    className='flex flex-col gap-2 p-2'
                >
                    <Row gutter={[8, 8]}>
                        <Col xxl={24} xl={24} sm={24}>
                            <Select
                                label='Phân loại biển báo'
                                placeholder='Chọn phân loại biển báo'
                                name='signCategory'
                                options={TypeSign}
                                allowClear={true}
                                showSearch={true}
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={24} xl={24} sm={24}>
                            <Select
                                label='Hình dạng biển báo'
                                placeholder='Chọn hình dạng biển báo'
                                name='shape'
                                options={ShapeSign}
                                allowClear={true}
                                showSearch={true}
                                required
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={24} xl={24} sm={24}>
                            <Input
                                label='Mã'
                                placeholder='Nhập tên'
                                name='code'
                                required
                                maxLength={100}
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={24} xl={24} sm={24}>
                            <Textarea
                                label='Ý nghĩa biển báo'
                                placeholder='Nhập ý nghĩa biển báo'
                                name='meaning'
                                maxLength={1000}
                            />
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col xxl={24} xl={24} sm={24}>
                            <Upload
                                listType="picture-card" // Hiển thị dạng thumbnail của ảnh
                                fileList={fileList}
                                onChange={handleChange}
                                beforeUpload={beforeUpload}
                                showUploadList={{ showPreviewIcon: true }} // Hiển thị icon preview cho file
                                maxCount={1}
                                accept="image/*"
                            >
                                <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                            </Upload>
                            {/* <div>
                                <input
                                    type="file"
                                    onChange={}
                                    accept="image/*"
                                />

                            </div> */}

                        </Col>
                        {/* <Col xxl={12} xl={12} sm={12}>
                            <div style={{ marginTop: 16 }}>
                                <h4>Preview:</h4>
                                {fileList.length > 0 && (
                                    <Space>
                                        {fileList.map((file: any) => (
                                            <Image
                                                key={file.uid}
                                                width={100}
                                                src={file.thumbUrl} // Dùng thumbUrl để hiển thị preview
                                            />
                                        ))}
                                    </Space>
                                )}

                            </div>
                        </Col> */}
                    </Row>
                </div>
            </Form>
        </Modal >
    );
};
