import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import '../../../index.css';
import { GeometricElms } from './components/GeometricElms';
import ModalAdd from './components/ModalAdd';
import { Split } from './components/Split';
import { Traffic } from './components/Traffic';
import { TITTLE, typeModal } from './config';
import { Button, Container, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config/common';
import { categoryUrlPath } from '@/constants/common';
import { usePermissionCheck } from '@/hooks';
import { CategoryAreaApi, OrganizationApi, RoadRouteApi, RoadStageApi, RoadStatusApi } from '@/service/API';
import { handleAfterDelete } from '@/utilities/common';
import { PAGE_SIZE } from '@/utilities/pagination';

const RoadStage: React.FC = () => {
  const permission = usePermissionCheck();
  //============== State base =================

  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState({
    page: 0,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });

  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openOtherDialog, setOpenOtherDialog] = useState<boolean>(false);
  const [showModalType, setShowModalType] = useState<any>();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [key, setKey] = useState<string>('');
  const [form] = Form.useForm();
  const [titleModal, setTitleModal] = useState<string>('Thêm mới đoạn đường');
  const [tilteOtherModal, setTitleOtherModal] = useState<string>('');
  const [valueForms, setValueForms] = useState<any>(null);
  const [disabled] = useState<boolean>(false);
  const [areaCategory, setAreaCategory] = useState<any[]>([]);
  const [orgCategory, setOrgCategory] = useState<any[]>([]);
  const [roadRoute, setRoadRoute] = useState<any[]>([]);
  // const [roadLevel, setRoadLevel] = useState<any[]>([]);
  const [roadStatus, setRoadStatus] = useState<any[]>([]);
  const [areaSelect, setAreaSelect] = useState<any>();
  const [roadDistanceId, setRoadDistanceId] = useState<number>();

  // ==================================== call API =================================
  const getAreaCategory = async (params: { page: number; size: number }) => {
    try {
      const res = await CategoryAreaApi.searchCategory(params);
      setAreaCategory(res.data.content);
    } catch (_) {
      /* empty */
    }
  };

  const getOrg = async (params: { page: number; size: number }) => {
    try {
      const res = await OrganizationApi.searchByAccounnt(params);
      setOrgCategory(res.data);
    } catch (_) {
      /* empty */
    }
  };

  const getRoadStatus = async () => {
    try {
      const res = await RoadStatusApi.getRoadStatus();
      setRoadStatus(res.data);
    } catch (_) {
      /* empty */
    }
  };

  const getRoadRoute = async (params: any) => {
    try {
      const res = await RoadRouteApi.getList(params);
      setRoadRoute(res.data.content);
    } catch (_) {
      /* empty */
    }
  };

  const getRoadCategory = async (params: { page: number; size: number }, key: string, contextPath: string) => {
    try {
      const res = await RoadStatusApi.getListCategory(params, contextPath);
      setValueForms(res.data);
    } catch (_) {
      /* empty */
    }
  };

  const getList = async (params: any) => {
    try {
      setLoading(true);
      const res = await RoadStageApi.getList(params);
      setListData(res.data);
    } catch (_) {
      /* empty */
    } finally {
      setLoading(false);
    }
  };

  const getDetail = async (params: any) => {
    try {
      const res = await RoadStageApi.getDetail(params);
      setValueForms(res.data);
    } catch (_) {
      /* empty */
    }
  };

  const onDelete = async (data: string) => {
    try {
      setLoading(true);
      await RoadStageApi.deletes(data);
      message.success('Xóa đoạn đường thành công');
      handleAfterDelete(listData?.content?.length, getList, query, setQuery);
      clearValue();
    } catch (error: any) {
      message.error(`Xóa đoạn đường thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };
  const handleSubmit = async (value: any) => {
    setLoading(true);
    try {
      const res = value.id ? await RoadStageApi.update(value) : await RoadStageApi.create(value);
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

  const clearValue = () => {
    setLoading(false);
    setOpenDeleteDialog(false);
  };

  const onSubmitForm = (values: any) => {
    const searchData = {
      name: values.name || null,
      routeId: values.roadRoute || null,
      areaId: areaSelect || null,
      page: 1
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

  const handleAdd = () => handleDialog('Thêm mới đoạn đường', 'add');
  const handleEdit = (record: any) => handleDialog('Cập nhật đoạn đường', 'edit', record);

  const handleExport = async () => {
    setLoading(true);
    try {
      await RoadStageApi.exportExcel(query);
      message.success('Tải về danh sách đoạn đường thành công!');
      setLoading(false);
    } catch (error: any) {
      message.error('Tải về danh sách thất bại: ' + error?.response?.data?.errorDetail);
      setLoading(false);
    }
  };

  const onCloseDialog = () => {
    setOpenDialog(false);
    setTitleModal('');
  };

  const onCloseOtherDialog = () => {
    setOpenOtherDialog(false);
    setShowModalType('');
    setRoadDistanceId(0);
  };

  const handleDelete = (record: any) => {
    setKey(record.id);
    setOpenDeleteDialog(true);
    form.setFieldsValue({ id: record.id, deleteName: record.name });
  };

  const handleChangeTreeSelect = (value: any) => {
    setAreaSelect(value);
  };

  const handleOther = (record: any, type: string) => {
    setShowModalType(type);
    setOpenOtherDialog(true);
    setTitleOtherModal(TITTLE[type]);
    setRoadDistanceId(record.id);
  };

  // ==================================== dynamic config =================================
  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE },
    {
      label: 'Tách đoạn đường',
      key: BUTTON_KEY.EDIT || BUTTON_KEY.ADD,
      onClick: () => handleOther(record, typeModal.split)
    },
    // {
    //   label: 'Gộp đoạn đường',
    //   key: BUTTON_KEY.EDIT || BUTTON_KEY.ADD,
    //   onClick: () => handleOther(record, typeModal.mergeRoad)
    // },
    {
      label: 'Tổ chức giao thông',
      key: typeModal.traffic,
      onClick: () => handleOther(record, typeModal.traffic)
    },
    // {
    //   label: 'Hồ sơ hoàn công',
    //   key: BUTTON_KEY.EDIT || BUTTON_KEY.ADD,
    //   onClick: () => handleOther(record, typeModal.fileCompleted)
    // },
    // {
    //   label: 'Văn bản pháp lý',
    //   key: BUTTON_KEY.EDIT || BUTTON_KEY.ADD,
    //   onClick: () => handleOther(record, typeModal.legalDocuments)
    // },
    {
      label: 'Yếu tố hình học',
      key: typeModal.geometric,
      onClick: () => handleOther(record, typeModal.geometric)
    }
    // record.isShow
    //   ? { label: 'Xem trên bản đồ', key: '8', onClick: () => handleOther(record, typeModal.viewOnMap) }
    //   : null
  ];

  const MODAL_TYPE: any = {
    [typeModal.traffic]: Traffic,
    [typeModal.geometric]: GeometricElms,
    [typeModal.split]: Split,
    [typeModal.mergeRoad]: null,
    [typeModal.fileCompleted]: null,
    [typeModal.legalDocuments]: null,
    [typeModal.viewOnMap]: null
  };
  const renderOptionsModal = () => {
    const DetailModal = MODAL_TYPE[showModalType];
    if (!DetailModal) return;
    const commonProps = {
      title: tilteOtherModal,
      onCancel: onCloseOtherDialog,
      open: openOtherDialog,
      disabled,
      roadDistanceId,
      permission
    };
    return <DetailModal key={showModalType} {...commonProps} />;
  };

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center' },
    { title: 'Tên', dataIndex: 'name', align: 'left' },
    { title: 'Địa phận', dataIndex: 'areaName', align: 'left', width: '15%' },
    { title: 'Khoảng cách so với KM0 (m)', dataIndex: 'range', align: 'right', width: '15%' },
    { title: 'Chiều dài (m)', dataIndex: 'longs', align: 'right', width: '10%' },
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
    getList(query);
  }, [query]);

  useEffect(() => {
    getList(query);
    getAreaCategory({ page: 0, size: 99999 });
    getRoadRoute({ page: 0, size: 99999 });
    getRoadStatus();
    getOrg({ page: 0, size: 99999 });
    getRoadCategory({ page: 0, size: 99999 }, 'roadLevel', categoryUrlPath.roadLevel);
  }, []);

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col  h-full p-2'>
            <Row gutter={[8, 8]}>
              <Col xxl={6} xl={6} sm={6}>
                <Select
                  label='Tuyến đường'
                  placeholder='Chọn tuyến đường'
                  name='roadRoute'
                  allowClear={true}
                  showSearch={true}
                  options={roadRoute}
                  fieldNames={{
                    value: 'id',
                    label: 'name'
                  }}
                  keySearch='name'
                ></Select>
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Treeselect
                  options={swapOptions(areaCategory ?? [])}
                  label='Địa phận'
                  placeholder='Chọn địa phận'
                  multiple={false}
                  onChange={handleChangeTreeSelect}
                  showParentName={true}
                  showCheckBox={false}
                  allowClear={true}
                />
              </Col>
              <Col xxl={6} xl={6} sm={6}>
                <Input label='Đoạn đường' name='name' placeholder='Nhập đoạn đường'></Input>
              </Col>
              <Col xxl={6} xl={6} sm={6} className='flex justify-end'>
                <Button htmlType='submit' type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
            <Row gutter={[8, 8]}>
              <Col span={24} className='flex justify-end'>
                <Button disabled={!permission.ADD} htmlType='button' type='primary' className='m-2' onClick={handleAdd}>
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
          propAreaCategory={areaCategory}
          propOrgCategory={orgCategory}
          propRoadStatus={roadStatus}
        ></ModalAdd>
      )}
      <DeleteModalConfirm
        name={form.getFieldValue('deleteName')}
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => onDelete(key)}
      ></DeleteModalConfirm>
      {renderOptionsModal()}
    </>
  );
};

export default RoadStage;
