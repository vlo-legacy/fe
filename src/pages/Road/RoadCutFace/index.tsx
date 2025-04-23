import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import '../../../index.css';
import ModalAdd from './components/ModalAdd';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { categoryUrlPath } from '@/constants/common';
import { useAppSelector } from '@/hooks/useAppSelector';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { RoadCutFaceApi, RoadStageApi, RoadStatusApi } from '@/service/API';
import { AUTH_MANAGER, CLIEN_ROLES } from '@/store/config';
import { handleAfterDelete } from '@/utilities/common';
import { PAGE_SIZE } from '@/utilities/pagination';

const RoadCutFace: React.FC = () => {
  const permission = usePermissionCheck();
  const roles = useAppSelector((state) => state[AUTH_MANAGER][CLIEN_ROLES]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });

  const [isChangeForm, setIsChangeForm] = useState<boolean>(false);
  const [isReload, setIsReload] = useState<boolean>(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [key, setKey] = useState<string>('');
  const [form] = Form.useForm();
  const [titleModal, setTitleModal] = useState<string>('Thêm mới đoạn mặt cắt');
  const [valueForms, setValueForms] = useState<any>(null);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [roadStage, setRoadStage] = useState<any[]>([]);
  const [areaSelect, setAreaSelect] = useState<any>();
  const [faceRoadStructure, setFaceRoadStructure] = useState<any[]>([]);
  const [technicalLevel, setTechnicalLevel] = useState<any[]>([]);
  const [planningLevel, setPlanningLevel] = useState<any[]>([]);

  // ==================================== call API =================================
  const getRoadStage = async (params: any) => {
    try {
      const res = await RoadStageApi.getList(params);
      setRoadStage(res.data.content);
    } catch (_) {}
  };

  const getRoadCategory = async (params: { page: number; size: number }, key: string, contextPath: string) => {
    try {
      const res = await RoadStatusApi.getListCategory(params, contextPath);
      switch (key) {
        case 'faceRoadStructure':
          setFaceRoadStructure(res.data.content);
          break;
        case 'planningLevel':
          setPlanningLevel(res.data.content);
          break;
        case 'technicallevel':
          setTechnicalLevel(res.data.content);
          break;
        default:
          return;
      }
      setValueForms(res.data);
    } catch (_) {}
  };

  const getList = async (params: any) => {
    try {
      setLoading(true);
      const res = await RoadCutFaceApi.getList(params);
      setListData(res.data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadCutFaceApi.getDetail(params);
      setValueForms(res.data);
    } catch (_) {}
  };

  const onDelete = async (data: string) => {
    try {
      setLoading(true);
      await RoadCutFaceApi.deletes(data);
      message.success('Xóa đoạn mặt cắt thành công');
      handleAfterDelete(listData?.content?.length, getList, query, setQuery);
      clearValue();
    } catch (error: any) {
      message.error(`Xóa đoạn mặt cắt thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (value: any) => {
    setLoading(true);
    try {
      const res = value.id ? await RoadCutFaceApi.update(value) : await RoadCutFaceApi.create(value);
      if (res) {
        message.success(value.id ? 'Cập nhật thành công' : 'Thêm mới thành công');
        getList(query);
        setOpenDialog(false);
      }
    } catch (error: any) {
      message.error(
        `${value.id ? 'Cập nhật' : 'Thêm mới'} thất bại: ${error?.response?.data?.errorDetail || 'Lỗi không xác định'}`
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================== Function base ========================

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const handleChangePage = (page: number, size: number) => {
    const newQuery = query.size === size ? { ...query, page } : { page: 1, size };
    setQuery(newQuery);
    getList(newQuery);
  };

  const clearValue = () => {
    setLoading(false);
    setIsChangeForm(false);
    setOpenDeleteDialog(false);
  };

  const onSubmitForm = (values: any) => {
    const searchData = {
      name: values.name || null,
      distanceId: values.roadStage || null
    };
    handleSearch(searchData);
  };

  const handleSearch = (value: any) => {
    setQuery((pre) => ({ ...pre, ...value, page: 0 }));
  };

  const handleDialog = (title: string, actionType: 'add' | 'edit', record?: any) => {
    setOpenDialog(true);
    setTitleModal(title);
    if (actionType === 'add') {
      setValueForms({});
    } else if (record) {
      getDetail(record.id);
    }
  };

  const handleAdd = () => handleDialog('Thêm mới đoạn mặt cắt', 'add');
  const handleEdit = (record: any) => handleDialog('Cập nhật đoạn mặt cắt', 'edit', record);

  const handleExport = async () => {
    setLoading(true);
    try {
      await RoadCutFaceApi.exportExcel(query);
      message.success('Tải về danh sách đoạn mặt cắt thành công!');
      setLoading(false);
    } catch (error: any) {
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleDelete = (record: any) => {
    setKey(record.id);
    setOpenDeleteDialog(true);
    form.setFieldsValue({ id: record.id, deleteName: record.name });
  };

  const handleViewMap = () => {};

  // ==================================== dynamic config =================================
  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: '1', onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: '2', onClick: () => handleDelete(record), disabled: !permission.DELETE },
    !record.isShow ? { label: 'Xem trên bản đồ', key: '8', onClick: handleViewMap } : null,
    !record.isShow ? { label: 'Xem trên bình đồ', key: '8', onClick: handleViewMap } : null
  ];

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Tên', dataIndex: 'name', align: 'left' },
    { title: 'Khoảng cách so với KM0 (m)', dataIndex: 'range', align: 'right', width: '15%' },
    { title: 'Chiều dài(m)', dataIndex: 'longs', align: 'right', width: '10%' },
    { title: 'Chiều rộng mặt đường (m)', dataIndex: 'longs', align: 'right', width: '15%' },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  // ========================== Loading base......................
  useEffect(() => {
    isReload && getList(query);
  }, [isReload]);

  useEffect(() => {
    getList(query);
    getRoadStage({ page: 0, size: 100 });
    getRoadCategory({ page: 0, size: 99999 }, 'faceRoadStructure', categoryUrlPath.faceRoadStructure);
    getRoadCategory({ page: 0, size: 99999 }, 'planningLevel', categoryUrlPath.planningLevel);
    getRoadCategory({ page: 0, size: 99999 }, 'technicallevel', categoryUrlPath.technicallevel);
  }, []);

  useEffect(() => {
    getList(query);
  }, [query]);

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col xxl={6} xl={6} sm={6}>
                <Select
                  label='Đoạn đường'
                  placeholder='Chọn đoạn đường'
                  name='roadStage'
                  allowClear={true}
                  showSearch={true}
                  options={roadStage}
                  fieldNames={{
                    value: 'id',
                    label: 'name'
                  }}
                ></Select>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Input
                  label='Mặt cắt'
                  name='name'
                  placeholder='Nhập đoạn mặt cắt'
                  onBlur={() => setIsChangeForm(true)}
                ></Input>
              </Col>
              <Col xxl={12} xl={12} sm={12} className='flex justify-end'>
                <Button htmlType='submit' type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd} disabled={!permission.ADD}>
                  Thêm mới
                </Button>
                <Button
                  htmlType='submit'
                  type='primary'
                  className='m-2'
                  style={{ marginRight: '1rem' }}
                  onClick={handleExport}
                >
                  Tải về danh sách
                </Button>
              </Col>
            </Row>
          </div>
          <div className='px-2'>
            <FlexTable
              height={'calc(100vh - 255px)'}
              rowKey={(record, index) => `${record.id}${index}`}
              columns={columns}
              dataSource={listData.content?.map((e, index) => ({
                ...e,
                key: query.page * query.size + index + 1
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
          </div>
        </Form>
      </Container>
      {openDialog && (
        <ModalAdd
          title={titleModal}
          onCancel={onCloseDialog}
          open={openDialog}
          handleSubmit={handleSubmit}
          setValueForm={valueForms}
          disabled={disabled}
          propSetIsReload={setIsReload}
          propRoadStage={roadStage}
          propTechnicalLevel={technicalLevel}
          propPlanningLevel={planningLevel}
          propFaceRoadStructure={faceRoadStructure}
        ></ModalAdd>
      )}
      <DeleteModalConfirm
        name={form.getFieldValue('deleteName')}
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => onDelete(key)}
      ></DeleteModalConfirm>
    </>
  );
};

export default RoadCutFace;
