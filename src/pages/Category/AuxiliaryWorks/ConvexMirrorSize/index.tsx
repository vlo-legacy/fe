import React, { useState } from 'react';
import { CloseOutlined, DeleteOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { Input as AntInput, Col, Form, Modal, Row, Space, Switch, Table, message } from 'antd';
// import { selectOptionStatus } from '../selectionOptions';
import { AddNew } from './components/AddNew';
import { BaseSelect, Button, Container, Select } from '@/components/Atoms';

const ConvexMirrorSize: React.FC = () => {
    const [form] = Form.useForm();
    const [data, setData] = useState<any[]>(
        JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]').map((item: any) => ({
            ...item,
            key: `${Number(item.key) + 1}`
        }))
    );
    const [visibleModalCreate, setVisibleModalCreate] = useState<boolean>(false);
    const [titleModal, setTitleModal] = useState<string>('Thêm mới loại kích thước gương cầu lồi');
    const [valueForms, setValueForms] = useState<any>(null);

    const handleSubmitFormCreate = (values: any, isContinue: boolean) => {
        const dataLocal = localStorage.getItem('ConvexMirrorSize');

        if (!dataLocal) {
            localStorage.setItem('ConvexMirrorSize', JSON.stringify([{ ...values, key: '0', status: true }]));
        } else {
            let dataTmp: any[] = JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]');
            if (valueForms && valueForms.key) {
                dataTmp = dataTmp.map((item) =>
                    item.key === valueForms.key ? { ...values, key: item.key, status: item.status } : item
                );
                message.success('Cập nhật thành công');
            } else {
                const newData: any = { ...values, key: `${dataTmp.length}`, status: true };
                dataTmp.push(newData);
                message.success('Thêm mới thành công');
            }
            localStorage.setItem('ConvexMirrorSize', JSON.stringify(dataTmp));
        }
        const mapDataTable = JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]').map((item: any) => ({
            ...item,
            key: `${Number(item.key) + 1}`
        }));
        setData(mapDataTable);

        if (isContinue) {
            setVisibleModalCreate(true);
        } else {
            setVisibleModalCreate(false);
        }
    };

    const openModalCreate = () => {
        setValueForms(null);
        setVisibleModalCreate(true);
    };

    const closeModalCreate = () => {
        setVisibleModalCreate(false);
        setTitleModal('Thêm mới loại kích thước gương cầu lồi');
    };

    const handleEdit = (key: string) => {
        const itemEdit = JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]')?.find(
            (item: any) => item?.key === `${Number(key) - 1}`
        );
        setVisibleModalCreate(true);
        setTitleModal('Cập nhật loại kích thước gương cầu lồi');
        setValueForms(itemEdit);
    };

    const handleChangeStatus = (checked: any, key: any) => {
        Modal.confirm({
            title: checked
                ? 'Bạn chắc chắn muốn kích hoạt loại kích thước gương cầu lồi?'
                : 'Bạn chắc chắn muốn vô hiệu hóa loại kích thước gương cầu lồi?',
            content: 'Thao tác này không thể hoàn tác.',
            okText: checked ? 'Kích hoạt' : 'Vô hiệu hóa',
            cancelText: 'Hủy',
            onOk: () => {
                let dataTmp: any[] = JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]');
                dataTmp = dataTmp.map((item) =>
                    item.key === `${Number(key) - 1}` ? { ...item, status: checked } : item
                );
                const mapDataTable = dataTmp.map((item: any) => ({
                    ...item,
                    key: `${Number(item.key) + 1}`
                }));
                setData(mapDataTable);
                localStorage.setItem('ConvexMirrorSize', JSON.stringify(dataTmp));
                message.success(checked ? 'Kích hoạt thành công' : 'Vô hiệu hóa thành công');
            },
            onCancel: () => { },
            okButtonProps: {
                size: 'small',
                style: {}
            },
            cancelButtonProps: {
                size: 'small'
            }
        });
    };

    const handleDelete = (key: string) => {
        Modal.confirm({
            title: 'Bạn chắc chắn muốn xóa loại kích thước gương cầu lồi?',
            content: 'Thao tác này không thể hoàn tác.',
            okText: 'Xóa',
            cancelText: 'Hủy',
            okType: 'danger',
            onOk: () => {
                const data = JSON.parse(localStorage.getItem('ConvexMirrorSize') || '[]');
                const updatedData = data.filter((item: any) => item.key !== key);
                const dataTable = updatedData.map((item: any) => ({
                    ...item,
                    key: `${Number(item.key) + 1}`
                }));
                setData(dataTable);
                localStorage.setItem('ConvexMirrorSize', JSON.stringify(updatedData));
                message.success('Xóa loại kích thước gương cầu lồi thành công!');
            },
            onCancel: () => { },
            okButtonProps: {
                size: 'small',
                style: {}
            },
            cancelButtonProps: {
                size: 'small'
            }
        });
    };

    const onSubmitForm = (values: any) => { };

    const columns: any[] = [
        {
            title: 'STT',
            dataIndex: 'key',
            align: 'center',
            width: '5%'
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            align: 'center',
            width: '10%'
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            align: 'center',
            width: '24%'
        },
        {
            title: 'Thao tác',
            key: 'actions',
            align: 'center',
            width: '8%',
            render: (record: any) => (
                <div className='flex justify-center'>
                    <Space>
                        <Button icon={<EditOutlined />} onClick={() => handleEdit(record.key)}></Button>
                        <Button
                            icon={<DeleteOutlined />}
                            onClick={() => handleDelete(`${Number(record.key) - 1}`)}
                        ></Button>
                    </Space>
                </div>
            )
        }
    ];

    return (
        <>
            <Container>
                <Form layout='vertical' onFinish={onSubmitForm} form={form}>
                    <div className='flex flex-col gap-2 p-2'>

                        <Row gutter={[8, 8]}>
                            <Col span={24} className='flex justify-end'>
                                <div>
                                    <Button
                                        htmlType='button'
                                        type='primary'
                                        style={{ marginRight: '1rem' }}
                                        onClick={openModalCreate}
                                    >
                                        Thêm mới
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Form>
                <div className='px-2'>
                    <Table columns={columns} dataSource={data} size='small' bordered pagination={{ pageSize: 10 }} />
                </div>
            </Container>

            <AddNew
                title={titleModal}
                onCancel={closeModalCreate}
                open={visibleModalCreate}
                handleSubmit={handleSubmitFormCreate}
                setValueForm={valueForms}
            ></AddNew>
        </>
    );
};

export default ConvexMirrorSize;
