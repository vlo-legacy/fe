import { useEffect, useState } from 'react';
import { Col, Form, MenuProps, Row, message } from 'antd';
import { Detail } from './components/Detail';
import { Button, Container, FlexTable, Input, TableAction } from '@/components/Atoms';
import Label from '@/components/Atoms/Label';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';
import { CategoryApi } from '@/service/API';
import { actionCode } from '@/utilities/actions';

const defaultGrid = {
  total: 0,
  content: []
};

const defaultPage = {
  page: 0,
  size: 25
};

export default function CategoryCommon() {
  const [groupSelected, setGroupSelected] = useState<any>(null);
  const [tempGroupSelected, setTempGroupSelected] = useState<any>(null);
  const [groupList, setGroupList] = useState<any>(null);
  const [keySearch, setKeySearch] = useState<any>(null);

  const [openModal, setOpenModal] = useState(false);
  const [leftLoading, setLeftLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [parentQuery, setParentQuery] = useState({
    ...defaultPage
  });
  const [query, setQuery] = useState({
    ...defaultPage,
    keySearch: null,
    groupList: null
  });
  const permisson = usePermissionCheck();
  const [categoryGroups, setCategoryGroups] = useState<Model.BasicDataTable>(defaultGrid);
  const [listData, setListData] = useState<Model.BasicDataTable>(defaultGrid);
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [parentGroups, setParentGroups] = useState<any>([]);

  const menuItems = (record: any) => {
    const items: MenuProps['items'] = [
      {
        label: 'Cập nhật',
        key: BUTTON_KEY.EDIT,
        disabled: !permisson.EDIT,
        onClick: () => {
          handleEdit(record);
        }
      },
      {
        label: 'Xóa',
        key: BUTTON_KEY.DEL,
        disabled: !permisson.DELETE,
        onClick: () => {
          handleDelete(record);
        }
      }
    ];
    return items;
  };

  useEffect(() => {
    getCategoryGroups({ ...parentQuery, isRoot: true });
  }, []);

  useEffect(() => {
    getCategoryGroups(parentQuery);
  }, [parentQuery]);

  useEffect(() => {
    getList(query);
  }, [query, groupSelected]);

  useEffect(() => {
    setGroupSelected(null);
    setQuery((pre) => ({ ...pre, ...defaultPage, groupList: groupList }));
  }, [groupList]);

  const getCategoryGroups = async (params: any) => {
    try {
      setLeftLoading(true);
      const isRoot = params?.isRoot;
      const res = await CategoryApi.getGroupList({
        page: params.page ?? defaultPage.page,
        size: params.size ?? defaultPage.size,
        parentId: params?.parentId || null,
        ...(isRoot && { isRoot: true })
      });

      if (isRoot) {
        setParentGroups(res?.data?.content);
      } else {
        setCategoryGroups(res?.data);
      }
    } catch (error) {
      // setCategoryGroups([]);
      console.error(error);
    } finally {
      setLeftLoading(false);
    }
  };

  const handleSearch = () => {
    setGroupSelected('');
    setQuery((pre) => ({ ...pre, page: defaultPage.page, keySearch: keySearch }));
  };

  const getList = async (params: any) => {
    try {
      setLoading(true);
      const res = await CategoryApi.getList(
        {
          page: params.page,
          size: params.size,
          keySearch: params?.keySearch,
          groupList: params?.groupList
        },
        groupSelected?.code
      );
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitForm = async (value: { name: string; description: string; id: string }) => {
    try {
      setLoading(true);
      if (value?.id) {
        const res = await CategoryApi.update(value, groupSelected?.code || tempGroupSelected?.code);
        if (res) message.success('Cập nhật thành công!');
      } else {
        const res = await CategoryApi.create(value, groupSelected?.code || tempGroupSelected?.code);
        if (res) message.success('Thêm mới thành công!');
      }
      getList(query);
    } catch (error: any) {
      value.id
        ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
        : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setOpenModal(false);
      setLoading(false);
      setTempGroupSelected(null);
    }
  };

  const handleCreate = () => {
    setTypeAction(actionCode.CREATE);
    setOpenModal(true);
    setValueForms({});
    setTitleModal('Thêm mới danh mục '.concat(getGroupName(groupSelected?.code)));
  };

  const handleEdit = (record: any) => {
    if (!groupSelected?.code) {
      setTempGroupSelected(record?.group);
    }

    setValueForms(record);
    form.setFieldsValue(record);
    setOpenModal(true);
    setTypeAction(actionCode.UPDATE);
    setTitleModal('Chỉnh sửa danh mục '.concat(getGroupName(groupSelected?.code) || record?.group?.name));
  };

  const handleDelete = (record: { id: string }) => {
    setValueForms(record);
    form.setFieldsValue(record);
    setOpenDeleteModal(true);
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await CategoryApi.deleteOne(form.getFieldValue('id'), groupSelected?.code);
      if (res) message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await CategoryApi.exportExcel({}, groupSelected?.code);
      message.success('Kết xuất danh sách thành công!');
      setLoading(false);
    } catch (error: any) {
      console.log('error', error);
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const closeModalCreate = () => {
    setOpenModal(false);
  };

  const onChangeKeySearch = (value: any) => {
    setKeySearch(value);
  };

  const handleChangeGroups = (value: any) => {
    setGroupSelected(value);
  };

  const getGroupName = (code: string) => {
    return categoryGroups?.content?.find((e: any) => e.code === code)?.name;
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    if (filters[2] && filters[2]?.length < parentGroups?.length) {
      setGroupList(
        categoryGroups?.content
          ?.filter((e: any) => filters[2]?.find((el: number) => e?.parent?.id === el))
          ?.map((e: any) => e?.id)
      );
    } else {
      setGroupList(null);
    }
  };

  const leftColumns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '60px'
    },
    {
      title: 'Danh mục',
      dataIndex: 'name',
      align: 'left',
      width: '40%'
    },
    {
      title: 'Tên loại danh mục',
      // dataIndex: 'parentName',
      align: 'left',
      render: (record: any) => (
        <div className='text-left'>
          <span>{record?.parent?.name}</span>
        </div>
      ),
      filters: parentGroups?.map((e: any) => ({ value: e?.id, text: e?.name })),
      onFilter: (value: any, record: any) => record?.parent?.id === value
    }
  ];

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '25%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'left'
    },
    {
      title: 'Loại danh mục',
      // dataIndex: 'description',
      align: 'left',
      render: (record: any) => (
        <div className='text-left'>
          <span>{record?.group?.name}</span>
        </div>
      )
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  return (
    <Container>
      <div className='flex flex-col gap-2 h-full p-2 flex-grow overflow-auto'>
        <Row gutter={[8, 8]}>
          <Col span={9} className='flex align-center'>
            <FlexTable
              height={'calc(100vh - 135px)'}
              rowKey={(record, index) => `${record.id}${index}`}
              columns={leftColumns}
              dataSource={categoryGroups?.content?.map((e: any, index: any) => ({
                ...e,
                stt: index + 1 + parentQuery.page * parentQuery.size
              }))}
              pagination={{
                total: categoryGroups.total,
                current: parentQuery.page,
                pageSize: parentQuery.size,
                onChange(page, size) {
                  setParentQuery((prevValue) => ({ ...prevValue, page: page, size }));
                }
              }}
              loading={leftLoading}
              onRow={(record) => ({
                onClick: () => handleChangeGroups(record)
              })}
              rowClassName={(record, index) =>
                record?.id === groupSelected?.id ? 'highlight-row' : index % 2 === 0 ? 'even-row' : 'odd-row'
              }
              onChange={handleTableChange}
            />
          </Col>

          <Col span={15}>
            <Row className='flex justify-between border border-b-0 border-solid border-gray-300 pl-2 '>
              <Col className='flex items-center'>
                <Input label={''} name='name' placeholder={`Nhập tên danh mục`} onChange={onChangeKeySearch}></Input>
                <div>
                  <Button
                    disabled={!permisson.VIEW}
                    htmlType='button'
                    type='primary'
                    className='m-2'
                    onClick={() => handleSearch()}
                  >
                    Tìm kiếm
                  </Button>
                </div>
              </Col>

              <Col className='flex '>
                <div>{groupSelected?.name && <Label label={`Danh sách ${groupSelected?.name}`}></Label>}</div>

                <Button
                  htmlType='button'
                  type='primary'
                  className='m-2'
                  onClick={() => handleExport()}
                  disabled={!(listData.content && listData.content?.length > 0)}
                >
                  Tải về danh sách
                </Button>

                <Button
                  htmlType='button'
                  type='primary'
                  className='m-2'
                  onClick={handleCreate}
                  disabled={
                    !(
                      categoryGroups.content &&
                      categoryGroups.content?.length > 0 &&
                      groupSelected?.name?.length > 0
                    ) || !permisson.ADD
                  }
                >
                  Thêm mới
                </Button>
              </Col>
            </Row>
            <Row>
              <FlexTable
                height={'calc(100vh - 185px)'}
                rowKey={(record, index) => `${record.id}${index}`}
                columns={columns}
                dataSource={listData?.content?.map((e: any, index: any) => ({
                  ...e,
                  stt: index + 1 + query.page * query.size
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
            </Row>
          </Col>
        </Row>

        <Detail
          title={titleModal}
          onCancel={closeModalCreate}
          open={openModal}
          handleSubmit={handleSubmitForm}
          setValueForm={valueForms}
          typeAction={typeAction}
          loading={loading}
        ></Detail>
        <DeleteModalConfirm
          name={form.getFieldValue('name')}
          open={openDeleteModal}
          onCancel={() => setOpenDeleteModal(false)}
          onConfirm={() => {
            setOpenDeleteModal(false);
            onDelete();
          }}
        ></DeleteModalConfirm>
      </div>
    </Container>
  );
}
