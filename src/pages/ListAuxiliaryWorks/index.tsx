import { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { FormAdd } from './FormAdd';
import { Button, Container, DatePicker, FlexTable, InfiniteSelect, Select, TableAction } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { PositionType, TypeObject } from '@/constants/common';
import { usePermissionCheck } from '@/hooks';
import { AuxiliaryCommonApi, ListAuxiliaryWorksApi, OrganizationApi } from '@/service/API';
import { actionCode, isUpdate } from '@/utilities/actions';
import { PAGE_SIZE } from '@/utilities/pagination';

const AuxiliaryWorks: React.FC = (props: any) => {
  const { propsSelected } = props;
  const [form] = Form.useForm();
  const permission = usePermissionCheck();
  const [loading, setLoading] = useState(false);
  const [listData, setListData] = useState<any>([]);
  const [actionType, setAction] = useState('');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [querySearch, setQuerySearch] = useState<any>(null);
  const [dataDonVi, setDataDonVi] = useState<any>();
  const [typeObject, setTypeObject] = useState<any>(null);
  const [typeAuxiliaryWorks, setTypeAuxiliaryWorks] = useState<any>(null);
  const [recDelete, setRecDelete] = useState<any>({});
  const [openModal, setOpenModal] = useState(false);
  const [typeCongTrinh, setTypeCongTrinh] = useState<any>();
  const [query, setQuery] = useState<Param.PageParams>({
    page: 0,
    size: PAGE_SIZE
  });

  const handleSubmitForm = async (value: any) => {
    if (!typeCongTrinh) return;
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await AuxiliaryCommonApi.update(value, typeCongTrinh);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await AuxiliaryCommonApi.create(value, typeCongTrinh);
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

  const getList = async (query: any) => {
    try {
      setLoading(true);
      const dataSearch: any = {
        ...query,
        date: query.date ? query.date.format('DD/MM/YYYY') : null
      };
      const res = await AuxiliaryCommonApi.getList(dataSearch, typeCongTrinh);
      setListData(res.data);
      setQuerySearch(dataSearch);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (id: string) => {
    if (!typeCongTrinh) return;
    try {
      const res = await AuxiliaryCommonApi.detail(id, typeCongTrinh);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const hanldeDelete = async () => {
    const id = recDelete.id;
    if (!typeCongTrinh || !id) return;
    try {
      setLoading(true);
      await AuxiliaryCommonApi.deleteOne(id, typeCongTrinh);
      message.success('Xóa thành công');
      getList(query);
    } catch (error: any) {
      message.error(`Xóa thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      setOpenDeleteModal(false);
    }
  };

  const handleAdd = () => {
    if (!typeCongTrinh) return;
    setAction(actionCode.CREATE);
    setOpenModal(true);
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await AuxiliaryCommonApi.exportExcel(querySearch, typeCongTrinh);
      message.success('Kết xuất danh sách thành công!');
    } catch (error: any) {
      message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: any) => {
    setAction(actionCode.UPDATE);
    setOpenModal(true);
    getChiTiet(record.id);
  };

  const handleDelete = (record: any) => {
    setRecDelete({
      id: record.id,
      name: record.name
    });
    setOpenDeleteModal(true);
  };

  const onChangeCongTrinh = (value: any) => {
    setTypeCongTrinh(value);
    setListData([]);
  };

  const onSubmitForm = (values: any) => {
    setQuery((pre) => ({ ...pre, page: 0, ...values }));
  };

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setDataDonVi(res?.data);
    } catch (error) {
      setDataDonVi([]);
    }
  };

  const onGetListAuxiliaryWorks = async () => {
    try {
      const res = await ListAuxiliaryWorksApi.getAuxiliaryWorks();
      setTypeAuxiliaryWorks(res?.data?.content);
      // setTypeCongTrinh();
    } catch (error) {
      setTypeAuxiliaryWorks([]);
    }
  };

  const getUrlObject = (value: any) => {
    let url = '';
    switch (value) {
      case 'ROAD':
        url = '/v1/road-face-distance/list';
        break;
      case 'BIG_BRIDGE':
        url = '/v1/structure/big-bridge/search';
        break;
      case 'OTHER_BRIDGE':
        url = '/v1/structure/other-bridge/search';
        break;
      case 'ROAD_TUNNEL':
        url = '/v1/structure/road-tunnel/search';
        break;
      case 'LEVEL_CROSSING':
        url = '/v1/structure/level-crossing/search';
        break;
      default:
        break;
    }
    return url;
  };
  const onChangeTypeObject = (value: any) => {
    setTypeObject(value);
    form.setFieldValue('objectIds', null);
  };

  const closeModalNew = () => {
    setOpenModal(false);
  };

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center'
    },
    {
      title: 'Tên công trình phụ trợ',
      dataIndex: 'name',
      align: 'left',
      width: '25%'
    },
    {
      title: 'Tên đối tượng',
      align: 'left',
      render: (text: any, record: any) => {
        return (
          <div style={{ textAlign: 'left' }}>
            {record.roadFaceDistanceName ||
              record.otherBridgeName ||
              record.levelCrossingName ||
              record.roadTunnelName ||
              record.bigBridgeName ||
              record?.objectName}
          </div>
        );
      }
    },
    {
      title: 'Khoảng cách so với Km0(m)',
      dataIndex: 'distanceToKm0',
      align: 'right'
    },
    {
      title: 'Vị trí',
      align: 'center',
      width: 80,
      render: (text: any, record: any) => {
        return <div style={{ textAlign: 'left' }}>{record.positionDisplayName || record.positionName}</div>;
      }
    },
    {
      title: 'Tình trạng',
      dataIndex: 'statusName',
      align: 'left',
      width: 100
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE }
  ];

  useEffect(() => {
    getList(query);
  }, [query, typeCongTrinh]);

  useEffect(() => {
    setListData([]);
    fetchTree();
    onGetListAuxiliaryWorks();
    // form.setFieldValue('culvertTypeId', 52);
  }, []);
  useEffect(() => {
    const congtrinh = propsSelected?.typeName || 'traffic-sign';
    form.setFieldValue('culvertTypeId', congtrinh);
    form.setFieldValue('objectType', propsSelected?.objectType);
    form.setFieldValue('objectIds', propsSelected?.id);
    setTypeCongTrinh(congtrinh);
    setTypeObject(propsSelected?.objectType);
    setQuery({
      ...query,
      ...form.getFieldsValue()
    });
  }, [propsSelected]);

  return (
    <Container>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={5} xl={5} sm={5}>
              <Select
                label='Loại công trình phụ trợ'
                placeholder='Chọn loại công trình phụ trợ'
                name='culvertTypeId'
                options={typeAuxiliaryWorks}
                allowClear={true}
                showSearch={true}
                onChange={onChangeCongTrinh}
                fieldNames={{
                  value: 'code',
                  label: 'name'
                }}
                keySearch='name'
                disabled={propsSelected}
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <DatePicker label='Ngày' name='date' placeholder='Chọn ngày' picker='date' />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <Select
                label='Loại đối tượng'
                placeholder='Chọn loại đối tượng'
                name='objectType'
                options={TypeObject}
                showSearch={true}
                onChange={onChangeTypeObject}
                disabled={propsSelected}
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <InfiniteSelect
                urlList={getUrlObject(typeObject)}
                // options={swapOptions(nameObject ?? [])}
                label='Tên đối tượng'
                placeholder='Chọn tên đối tượng'
                mode={'multiple'}
                name='objectIds'
                defaultValue={
                  propsSelected
                    ? [
                        {
                          id: propsSelected?.id,
                          name: propsSelected?.name
                        }
                      ]
                    : null
                }
                disabled={propsSelected}
              />
            </Col>
            <Col xxl={4} xl={4} sm={4} className='flex justify-end'>
              <Button htmlType='submit' type='primary' className='m-2'>
                Tìm kiếm
              </Button>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={5} xl={5} sm={5}>
              <Treeselect
                options={swapOptions(dataDonVi ?? [])}
                label={'Đơn vị quản lý'}
                placeholder={`Chọn đơn vị quản lý`}
                multiple={false}
                name='organizationIds'
                showParentName={true}
              />
            </Col>
            <Col xxl={5} xl={5} sm={5}>
              <Select label='Vị trí' placeholder='Chọn vị trí' name='position' options={PositionType} />
            </Col>
            <Col span={14} className='flex justify-end'>
              {typeCongTrinh && (
                <div>
                  <Button
                    htmlType='button'
                    type='primary'
                    className='m-2'
                    onClick={handleAdd}
                    disabled={!permission.ADD}
                  >
                    Thêm mới
                  </Button>
                </div>
              )}
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleExport}>
                  Tải về danh sách
                </Button>
              </div>
            </Col>
          </Row>
          <FlexTable
            height={'calc(100vh - 255px)'}
            columns={columns}
            dataSource={listData?.content?.map((e: any, index: any) => ({
              ...e,
              stt: index + 1 + query.page * query.size
            }))}
            loading={loading}
            pagination={{
              total: listData.total,
              current: query.page,
              pageSize: query.size,
              onChange(page, size) {
                setQuery((prevValue) => ({ ...prevValue, page: page, size }));
              }
            }}
          />
        </div>
      </Form>
      <FormAdd
        title={isUpdate(actionType) ? 'Cập nhật ' : 'Thêm mới '}
        onCancel={() => closeModalNew()}
        open={openModal}
        handleSubmit={handleSubmitForm}
        setValueForm={valueForms}
        typeAction={actionType}
        listDataDonVi={swapOptions(dataDonVi ?? [])}
        type={typeCongTrinh}
        propsSelected={propsSelected}
      />
      <DeleteModalConfirm
        name={recDelete.name}
        open={openDeleteModal}
        onCancel={() => setOpenDeleteModal(false)}
        onConfirm={hanldeDelete}
      />
    </Container>
  );
};
export default AuxiliaryWorks;
