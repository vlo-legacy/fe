import { SetStateAction, useEffect, useState } from 'react';
import { DeleteOutlined, EditOutlined, FileAddOutlined } from '@ant-design/icons';
import { Col, Form, Row, Space, Typography, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
import { AddNewRight } from './components/AddNewRight';
import { Button, Container, Descriptions, FlexTable, Input, Modal, TableAction, Textarea } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { categoryUrlPath } from '@/constants/common';
import { RoadStatusApi } from '@/service/API';
import { Category } from '@/service/API/category/types';

export default function RoadStatusCategory() {
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState({
    page: 1,
    size: 25
  });

  const [queryRight, setQueryRight] = useState({
    page: 1,
    size: 25,
    roadStatusId: null
  });

  const [listLeft, setListLeft] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [listRight, setListRight] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });

  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [showAddRight, setShowAddRight] = useState<boolean>(false);
  const [categoryRoadLevel, setCategoryRoadLevel] = useState<any>([]);
  const [categoryRoadRank, setCategoryRoadRank] = useState<any>([]);
  const [type, setType] = useState<string>('');

  const onSelectChange = (row: any) => {
    const newQuery = { ...queryRight, roadStatusId: row.id };
    setQueryRight(newQuery);
    getListRight(newQuery);
    setShowAddRight(true);
  };

  const getListLeft = async (params: { page: number; size: number }) => {
    try {
      setLoading(true);
      const res = await RoadStatusApi.getList({
        page: params.page - 1,
        size: params.size
      });
      setListLeft(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getListRight = async (params: any) => {
    try {
      setLoading(true);
      const res = await RoadStatusApi.getListChildren({
        page: params.page - 1,
        size: params.size,
        roadStatusId: params.roadStatusId
      });
      setListRight(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getDetail = async (params: string, type: string) => {
    try {
      if (type == 'left') {
        const res = await RoadStatusApi.getDetail(params);
        setValueForms(res.data);
      } else {
        const res = await RoadStatusApi.getDetailRoadLevel(params);
        setValueForms(res.data);
      }
    } catch (_) {
    } finally {
    }
  };

  const getCategory = async (params: { page: number; size: number }, key: string, contextPath: string) => {
    try {
      const res = await RoadStatusApi.getListCategory(params, contextPath);
      switch (key) {
        case 'roadLevel':
          setCategoryRoadLevel(res.data.content);
          break;
        case 'roadRank':
          setCategoryRoadRank(res.data.content);
          break;
        default:
          return;
      }
      setValueForms(res.data);
    } catch (_) {
    } finally {
    }
  };

  const handleSubmitForm = async (value: { name: string; description: string; id: string }) => {
    setLoading(true);
    const isLeft = type === 'left';
    const apiUpdate = isLeft ? RoadStatusApi.update : RoadStatusApi.updateRoadLevel;
    const apiCreate = isLeft ? RoadStatusApi.create : RoadStatusApi.createRoadLevel;
    try {
      const newData = isLeft ? value : { ...value, parentId: queryRight?.roadStatusId };
      const res = newData.id ? await apiUpdate(newData) : await apiCreate(newData);
      if (res) {
        message.success(newData.id ? 'Cập nhật thành công' : 'Thêm mới thành công');
        getCategory({ page: 0, size: 99999 }, 'roadLevel', categoryUrlPath.roadLevel);
        getCategory({ page: 0, size: 99999 }, 'roadRank', categoryUrlPath.roadRank);
      }
      if (isLeft) {
        getListLeft(query);
      } else {
        getListRight({ page: queryRight.page, size: queryRight.size, roadStatusId: queryRight?.roadStatusId });
      }
    } catch (error: any) {
      message.error(`${value.id ? 'Cập nhật' : 'Thêm mới'} thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setOpenModal(false);
      setLoading(false);
    }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      if (type == 'left') {
        await RoadStatusApi.deletes(form.getFieldValue('id'));
      } else {
        await RoadStatusApi.deletesRoadLevel(form.getFieldValue('id'));
      }
      message.success('Xóa thành công');
      getListLeft(query);
      getListRight(queryRight);
      form.resetFields();
      setOpenDeleteModal(false);
    } catch (error: any) {
      message.error(`Xóa thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await RoadStatusApi.exportExcel({});
      message.success('Kết xuất danh sách địa phận thành công!');
      setLoading(false);
    } catch (error: any) {
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const closeModalCreate = () => {
    setOpenModal(false);
    setTitleModal('Thêm mới địa phận');
  };

  // ======================== Function base ========================
  // phân trang
  const handleChangePage = (page: number, size: number, query: any, type: string) => {
    let newQuery = { ...query };
    // next trang
    if (query.size == size) {
      newQuery = { ...newQuery, page: page };
    }
    // doi so luong bản ghi 1 trang
    else {
      newQuery = { ...newQuery, page: 1, size: size };
    }
    if (type == 'left') {
      setQuery(newQuery);
    } else {
      setQueryRight(newQuery);
    }
  };

  const handleAdd = (typeValue: string, title: string) => {
    setType(typeValue);
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ roadStatusId: null });
    setTitleModal(title);
  };

  const handleEdit = (record: { id: string }, typeValue: string, title: string) => {
    form.setFieldsValue(record);
    setOpenModal(true);
    getDetail(record.id, typeValue);
    setTypeAction('edit');
    setType(typeValue);
    setTitleModal(title);
  };

  const handleDelete = (record: { id: string }, typeValue: string) => {
    form.setFieldsValue(record);
    setOpenDeleteModal(true);
    setType(typeValue);
  };

  const handleAddLeft = () => handleAdd('left', 'Thêm mới tình trạng đường');
  const handleAddRight = () => handleAdd('right', 'Thêm mới cấp, bậc đường');
  const handleEditLeft = (record: { id: string }) => handleEdit(record, 'left', 'Chỉnh sửa tình trạng đường');
  const handleEditRight = (record: { id: string }) => handleEdit(record, 'right', 'Chỉnh sửa cấp, bậc đường');
  const handleDeleteLeft = (record: { id: string }) => handleDelete(record, 'left');
  const handleDeleteRight = (record: { id: string }) => handleDelete(record, 'right');

  const menuItems = (record: any, type: 'left' | 'right') => {
    const onEdit = type === 'left' ? handleEditLeft : handleEditRight;
    const onDelete = type === 'left' ? handleDeleteLeft : handleDeleteRight;

    const items: MenuProps['items'] = [
      {
        label: 'Cập nhật',
        key: '2',
        onClick: () => {
          onEdit(record);
        }
      },
      {
        label: 'Xóa',
        key: '3',
        onClick: () => {
          onDelete(record);
        }
      }
    ];
    return items;
  };

  const columnsLeft: any = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
      width: 60
    },
    // {
    //   title: 'Mã',
    //   dataIndex: 'code',
    //   align: 'left',
    //   width: '10%'
    // },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'left',
      width: '30%'
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      align: 'left'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: 100,
      render: (record: any) => <TableAction menu={menuItems(record, 'left')} />
    }
  ];

  const columnsRight: any = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
      width: 60
    },
    {
      title: 'Cấp đường',
      dataIndex: 'levelName',
      align: 'left',
      width: '30%'
    },
    {
      title: 'Bạc đường',
      dataIndex: 'stepName',
      align: 'left',
      width: '30%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: 100,
      render: (record: any) => <TableAction menu={menuItems(record, 'right')} />
    }
  ];

  // Loading.......

  useEffect(() => {
    getListLeft(query);
  }, [query]);

  useEffect(() => {
    if (queryRight.roadStatusId) {
      getListRight(queryRight);
    }
  }, [queryRight]);

  useEffect(() => {
    getCategory({ page: 0, size: 99999 }, 'roadLevel', categoryUrlPath.roadLevel);
    getCategory({ page: 0, size: 99999 }, 'roadRank', categoryUrlPath.roadRank);
  }, []);

  return (
    <Container>
      <div className='flex flex-col h-full p-2'>
        <Row gutter={[8, 8]} justify={'space-between'}>
          <Col span={15} style={{ justifyContent: 'space-between' }} className='flex justify-start'>
            <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 16, padding: '5px 5px 5px 5px' }}>
              Tình trạng đường
            </Typography.Text>
            <div>
              <Button htmlType='button' type='primary' className='m-2' onClick={handleAddLeft}>
                Thêm mới
              </Button>
            </div>
          </Col>
          <Col span={9} style={{ justifyContent: 'space-between' }} className='flex justify-start'>
            <Typography.Text style={{ color: 'var(--gt-primary-color)', fontSize: 16, padding: '5px 5px 5px 5px' }}>
              Danh sách cấp, bậc đường
            </Typography.Text>
            {showAddRight && (
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAddRight}>
                  Thêm mới
                </Button>
              </div>
            )}
          </Col>
        </Row>
        <Row gutter={[8, 8]}>
          <Col span={15} className='flex justify-start'>
            <FlexTable
              columns={columnsLeft}
              dataSource={listLeft.content?.map((e, index) => ({
                ...e,
                key: index + 1
              }))}
              pagination={{
                total: listLeft.total,
                current: query.page + 1,
                pageSize: query.size,
                onChange: (page, size) => handleChangePage(page, size, query, 'left')
              }}
              loading={loading}
              onRow={(record) => ({
                onClick: () => onSelectChange(record)
              })}
              rowClassName={(record, index) =>
                record?.id === queryRight?.roadStatusId ? 'highlight-row' : index % 2 === 0 ? 'even-row' : 'odd-row'
              }
            />
          </Col>
          <Col span={9} className='flex justify-end'>
            <FlexTable
              columns={columnsRight}
              dataSource={listRight.content?.map((e, index) => ({
                ...e,
                key: index + 1
              }))}
              pagination={{
                total: listRight.total,
                current: queryRight.page + 1,
                pageSize: queryRight.size,
                onChange: (page, size) => handleChangePage(page, size, queryRight, 'right')
              }}
              loading={loading}
            />
          </Col>
        </Row>
        {type != 'right' ? (
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
          ></AddNew>
        ) : (
          <AddNewRight
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
            propOptionRoadLevel={categoryRoadLevel}
            propOptionRoadStep={categoryRoadRank}
          ></AddNewRight>
        )}
        <DeleteModalConfirm
          name={
            type == 'left'
              ? form.getFieldValue('name')
              : form.getFieldValue('levelName') + ',' + form.getFieldValue('stepName')
          }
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
