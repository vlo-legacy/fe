import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { ShapeSign, TypeSign } from '@/constants/common';
import { SignApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

export default function Sign() {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState<Param.PageParams>({
        page: 0,
        size: PAGE_SIZE
    });
    const [listData, setListData] = useState<Model.BasicDataTable>({
        total: 0,
        content: []
    });
    const [form] = Form.useForm();
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [valueForms, setValueForms] = useState<any>(null);
    const [titleModal, setTitleModal] = useState<string>('');
    const [typeAction, setTypeAction] = useState<string>('');
    const [querySearch, setQuerySearch] = useState<any>(null);
    const [groupSelected, setGroupSelected] = useState<any>(null);
    const [recDelete, setRecDelete] = useState<any>({});

    useEffect(() => {
        getList(query);
    }, [query, groupSelected]);

    const getList = async (values: any) => {
        try {
            setLoading(true);
            const res = await SignApi.getListSign(values);
            setListData(res.data);
            setQuerySearch(values);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getChiTiet = async (params: any) => {
        try {
            const res = await SignApi.getDetailSign(params);
            setValueForms(res.data);
        } catch (_) {
            return;
        }
    };

    const handleSubmitForm = async (value: any, listImage: any) => {
        const formData = new FormData();
        formData.append('data ', JSON.stringify(value));
        if (listImage) {
            const file = listImage[0];
            formData.append('image', file?.originFileObj || null);
        }
        try {
            setLoading(true);
            if (value.id !== undefined) {
                const res = await SignApi.updateSign(formData);
                if (res) message.success('Cập nhật thành công');
            } else {
                const res = await SignApi.createSign(formData);
                if (res) message.success('Thêm mới thành công');
            }
            getList(query);
            setOpenModal(false);
        } catch (error: any) {
            value.id
                ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
                : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
        } finally {
            setLoading(false);
        }
    };

    const closeModalCreate = () => {
        setOpenModal(false);
        setTitleModal('Thêm mới loại biển báo');
    };

    // =========
    const handleAdd = () => {
        setTypeAction('add');
        setOpenModal(true);
        setValueForms({ parentId: null });
        setTitleModal('Thêm mới loại biển báo');
    };

    const handleEdit = (record: any) => {
        setOpenModal(true);
        getChiTiet(record.id);
        setTypeAction('edit');
        setTitleModal('Chỉnh sửa loại biển báo');
    };

    const handleDelete = (record: { id: string, code: string }) => {
        setRecDelete({
            id: record.id,
            code: record.code
        })
        setOpenDeleteModal(true);
    };

    const columns: any = [
        {
            title: 'STT',
            dataIndex: 'stt',
            align: 'center',
            width: 60,
        },
        {
            title: 'Phân loại biển báo',
            dataIndex: 'signCategory',
            align: 'left',
            width: '20%',
            render: (signCategory: any) => {
                const record = TypeSign.find((item) => item.value == signCategory);
                return <div style={{ textAlign: 'left' }}>{record ? record.label : ''}</div>;
            }
        },
        {
            title: 'Hình dạng',
            dataIndex: 'shape',
            align: 'left',
            width: '20%',
            render: (shape: any) => {
                const record = ShapeSign.find((item) => item.value == shape);
                return <div style={{ textAlign: 'left' }}>{record ? record.label : ''}</div>;
            }
        },
        {
            title: 'Mã',
            dataIndex: 'code',
            align: 'center',
            width: 100
        },
        {
            title: 'Ý nghĩa',
            dataIndex: 'meaning',
            align: 'left',
            width: '20%'
        },
        {
            title: 'Hình ảnh',
            dataIndex: 'image',
            align: 'center',
            width: '8%',
            render: (image: any) => {
                if (!image) {
                    return null;
                }
                return (
                    <img
                        src={`${import.meta.env.VITE_CATEGORY_API_URL}/v1/minio/file?filePath=${image}`}
                        alt='avatar'
                        style={{ width: 50, height: 50, objectFit: 'cover' }}
                    />
                );
            }
        },
        {
            title: 'Tùy chọn',
            key: 'actions',
            align: 'center',
            width: 100,
            render: (record: any) => <TableAction menu={menuItems(record)} />
        }
    ];

    const menuItems = (record: any): MenuProps['items'] => [
        { label: 'Cập nhật', key: '1', onClick: () => handleEdit(record) },
        { label: 'Xóa', key: '2', onClick: () => handleDelete(record) },
    ];

    const onDelete = async () => {
        try {
            setLoading(true);
            const res = await SignApi.deleteSign(recDelete.id);
            if (res) message.success('Xóa thành công');
            getList(query);
        } catch (error: any) {
            message.error(`Xóa loại biển báo thất bại: ${error?.response?.data?.errorDetail}`);
        } finally {
            setLoading(false);
            form.resetFields();
            setOpenDeleteModal(false);
        }
    };

    const handleExport = async () => {
        setLoading(true);
        try {
            await SignApi.exportExcel(querySearch);
            message.success('Kết xuất danh sách loại biển báo thành công!');
            setLoading(false);
        } catch (error: any) {
            console.log('error', error);
            message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
            setLoading(false);
        }
    };

    const onSubmitForm = (values: any) => {
        setGroupSelected('');
        setQuery((pre) => ({ ...pre, page: 0, ...values }));
    };

    return (
        <Container>
            <Form layout='vertical' onFinish={onSubmitForm} form={form}>
                <div className='flex flex-col  h-full p-2'>
                    <Row gutter={[8, 8]}>
                        <Col xxl={12} xl={12} sm={12}>
                            <Select label='Phân loại biển báo'
                                placeholder='Chọn phân loại biển báo'
                                name='signCategories'
                                allowClear={true}
                                showSearch={true}
                                options={TypeSign}
                                keySearch='name'
                                mode='multiple'
                            />
                        </Col>
                        <Col xxl={6} xl={6} sm={6}>
                            <Input label='Mã biển báo' name='code' placeholder='Nhập mã biển báo' />
                        </Col>
                        <Col xxl={6} xl={6} sm={6} className='flex justify-end'>
                            <Button htmlType='submit' type='primary' className='m-2'>
                                Tìm kiếm
                            </Button>
                        </Col>
                    </Row>
                    <Row gutter={[8, 8]}>
                        <Col span={24} className='flex justify-end'>
                            <div>
                                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd}>
                                    Thêm mới
                                </Button>
                            </div>
                            <div>
                                <Button htmlType='button' type='primary' className='m-2' onClick={() => handleExport()}>
                                    Tải về danh sách
                                </Button>
                            </div>
                        </Col>
                    </Row>
                    <FlexTable
                        height={'calc(100vh - 245px)'}
                        columns={columns}
                        dataSource={listData.content?.map((e, index) => ({
                            ...e,
                            stt: index + 1 + query.page * query.size,
                        }))}
                        pagination={{
                            total: listData.total,
                            current: query.page,
                            pageSize: query.size,
                            onChange(page, size) {
                                setQuery((prevValue) => ({ ...prevValue, page: page, size }));
                            }
                        }}
                        loading={loading}
                    />
                    <AddNew
                        title={titleModal}
                        onCancel={closeModalCreate}
                        open={openModal}
                        handleSubmit={handleSubmitForm}
                        setValueForm={valueForms}
                        typeAction={typeAction}
                    />
                    <DeleteModalConfirm
                        name={recDelete.code}
                        open={openDeleteModal}
                        onCancel={() => setOpenDeleteModal(false)}
                        onConfirm={() => {
                            setOpenDeleteModal(false);
                            onDelete();
                        }}
                    ></DeleteModalConfirm>
                </div>
            </Form>
        </Container>
    );
}
