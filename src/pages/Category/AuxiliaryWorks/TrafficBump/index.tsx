import React, { useState } from 'react';
import { CloseOutlined, DeleteOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { Input as AntInput, Col, Form, Modal, Row, Space, Switch, Table, message } from 'antd';
// import { selectOptionStatus } from '../selectionOptions';
import { AddNew } from './components/AddNew';
import { BaseSelect, Button, Container, Select, Input, DatePicker } from '@/components/Atoms';

const TrafficBump: React.FC = () => {
    const [form] = Form.useForm();
    const [data, setData] = useState<any[]>(
        JSON.parse(localStorage.getItem('TrafficBump') || '[]').map((item: any) => ({
            ...item,
            key: `${Number(item.key) + 1}`
        }))
    );
    const [visibleModalCreate, setVisibleModalCreate] = useState<boolean>(false);
    const [titleModal, setTitleModal] = useState<string>('Thêm mới loại gồ giảm tốc');
    const [valueForms, setValueForms] = useState<any>(null);

    const handleSubmitFormCreate = (values: any, isContinue: boolean) => {
        const dataLocal = localStorage.getItem('TrafficBump');

        if (!dataLocal) {
            localStorage.setItem('TrafficBump', JSON.stringify([{ ...values, key: '0', status: true }]));
        } else {
            let dataTmp: any[] = JSON.parse(localStorage.getItem('TrafficBump') || '[]');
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
            localStorage.setItem('TrafficBump', JSON.stringify(dataTmp));
        }
        const mapDataTable = JSON.parse(localStorage.getItem('TrafficBump') || '[]').map((item: any) => ({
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
        setTitleModal('Thêm mới loại gồ giảm tốc');
    };

    const handleEdit = (key: string) => {
        const itemEdit = JSON.parse(localStorage.getItem('TrafficBump') || '[]')?.find(
            (item: any) => item?.key === `${Number(key) - 1}`
        );
        setVisibleModalCreate(true);
        setTitleModal('Cập nhật loại gồ giảm tốc');
        setValueForms(itemEdit);
    };

    const handleDelete = (key: string) => {
        Modal.confirm({
            title: 'Bạn chắc chắn muốn xóa loại gồ giảm tốc?',
            content: 'Thao tác này không thể hoàn tác.',
            okText: 'Xóa',
            cancelText: 'Hủy',
            okType: 'danger',
            onOk: () => {
                const data = JSON.parse(localStorage.getItem('TrafficBump') || '[]');
                const updatedData = data.filter((item: any) => item.key !== key);
                const dataTable = updatedData.map((item: any) => ({
                    ...item,
                    key: `${Number(item.key) + 1}`
                }));
                setData(dataTable);
                localStorage.setItem('TrafficBump', JSON.stringify(updatedData));
                message.success('Xóa loại gồ giảm tốc thành công!');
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

    const onSubmitForm = (values: any) => {
    };

    const columns: any[] = [
        {
            title: 'STT',
            dataIndex: 'key',
            align: 'center',
            width: '5%'
        },
        {
            title: 'Tên công trình phụ trợ',
            dataIndex: 'fullname',
            align: 'center',
            width: '14%',
        },
        {
            title: 'Tên đối tượng',
            dataIndex: 'nameObject',
            align: 'center',
            width: '17%',
        },
        {
            title: 'Khoảng cách so với Km0(m)',
            dataIndex: 'distanceKm0',
            align: 'center',
            width: '17%',
        },
        {
            title: 'Vị trí',
            dataIndex: 'location',
            align: 'center',
            width: '17%',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            align: 'center',
            width: '17%',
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
                            <Col xxl={5} xl={5} sm={5}>
                                <DatePicker label='Ngày' name='year' placeholder='dd/mm/yyyy' picker='year'></DatePicker>
                            </Col>
                            <Col xxl={5} xl={5} sm={5}>
                                <Select
                                    label='Loại đối tượng'
                                    name='typeObject'
                                    // options={selectOptionStatus}
                                    options={[]}
                                    allowClear={true}
                                    showSearch={true}
                                ></Select>
                            </Col>
                            <Col xxl={5} xl={5} sm={5}>
                                <Input label='Tên đối tượng' name='nameObject' placeholder='Tài khoản'></Input>
                            </Col>
                            <Col xxl={5} xl={5} sm={5}>
                                <Input label='Loại công trình phụ trợ' name='typeAuxiliaryWorks' placeholder='Họ và tên'></Input>
                            </Col>
                            <Col xxl={4} xl={4} sm={4} className='flex justify-end'>
                                <Button
                                    htmlType='submit'
                                    type='primary'
                                    style={{ marginTop: '10px', width: '100px' }}
                                >
                                    Tìm kiếm
                                </Button>
                            </Col>

                        </Row>
                        <Row gutter={[8, 8]}>
                            <Col xxl={5} xl={5} sm={5}>
                                <Select
                                    label='Đơn vị quản lý'
                                    name='managementUnit'
                                    // options={selectOptionStatus}
                                    options={[]}
                                    allowClear={true}
                                    showSearch={true}
                                ></Select>
                            </Col>
                            <Col xxl={5} xl={5} sm={5}>
                                <Select
                                    label='Vị trí'
                                    name='location'
                                    // options={selectOptionStatus}
                                    options={[]}
                                    allowClear={true}
                                    showSearch={true}
                                ></Select>
                            </Col>
                            <Col xxl={14} xl={14} sm={14} className='flex justify-end' >
                                <div>
                                    <Button
                                        htmlType='button'
                                        type='primary'
                                        onClick={openModalCreate}
                                        style={{ marginTop: '10px', width: '100px' }}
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

export default TrafficBump;
