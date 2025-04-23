import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message } from 'antd';
import '../../index.css';
import { convertToCamelCase } from './config';
import { Button, Container, FlexTable, Input, Select } from '@/components/Atoms';
import { dynamicConfigProperty } from '@/constants/common';
import { ConfigDynamicFieldApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

const ConfigDynamicField: React.FC = () => {
  const [form] = Form.useForm();
  const [listData, setListData] = useState<Model.BasicDataTable>({
    total: 0,
    content: []
  });
  const [query, setQuery] = useState<any>({
    page: 1,
    size: PAGE_SIZE
  });
  const [loading, setLoading] = useState(false);

  const getList = async (params: { page: number; size: number; name: string; type: string }) => {
    try {
      setLoading(true);
      const res = await ConfigDynamicFieldApi.getList({
        page: params.page - 1,
        size: params.size,
        name: params.name,
        type: params.type
      });
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: any) => {
    const resetPagination = { page: 1, size: PAGE_SIZE };
    const searchReq = {
      ...query,
      ...resetPagination,
      name: value.name,
      roadType: Number(value.roadType) || null
    };
    setQuery(searchReq);
    getList(searchReq);
  };

  const handleChangePage = (page: number, size: number) => {
    const newQuery = query.size === size ? { ...query, page } : { page: 1, size };
    setQuery(newQuery);
    getList(newQuery);
  };

  const onSubmitForm = async (values: any) => {
    const saveData = {
      ...values,
      property: convertToCamelCase(values.name)
    };
    try {
      setLoading(true);
      const res = values.id
        ? await ConfigDynamicFieldApi.create(saveData)
        : await ConfigDynamicFieldApi.create(saveData);
      if (res) {
        message.success(values.id ? 'Cập nhật thành công' : 'Thêm mới thành công');
        getList(query);
      }
    } catch (error: any) {
      message.error(
        `${values.id ? 'Cập nhật' : 'Thêm mới'} thất bại: ${error?.response?.data?.errorDetail || 'Lỗi không xác định'}`
      );
    } finally {
      setLoading(false);
    }
  };

  const columns: any[] = [
    { title: 'STT', dataIndex: 'key', align: 'center', width: '5%' },
    { title: 'Tên', dataIndex: 'name', align: 'left' },
    { title: 'Trường thông tin', dataIndex: 'property', align: 'left', width: '25%' },
    { title: 'Loại', dataIndex: 'type', align: 'left', width: '25%' }
  ];

  useEffect(() => {
    getList(query);
  }, []);

  const extendReturn = (data: any) => {
    return (
      <Row gutter={[8, 8]}>
        {data?.map((x: { name: string; property: string | number | (string | number)[] }, index: number) => {
          return (
            <Col key={index} xxl={12}>
              <Input label={x.name} name={x.property} placeholder={`Nhập ${x.name}`} />
            </Col>
          );
        })}
      </Row>
    );
  };

  return (
    <>
      <Container>
        <Form layout='vertical' onFinish={onSubmitForm} form={form}>
          <div className='flex flex-col gap-2 p-2'>
            <Row gutter={[8, 8]}>
              <Col xxl={4} xl={6} sm={6}>
                <Select
                  label='Đối tượng'
                  placeholder='Chọn đối tượng'
                  name='type'
                  allowClear={true}
                  showSearch={true}
                  options={dynamicConfigProperty}
                  fieldNames={{
                    value: 'desTable',
                    label: 'name'
                  }}
                  keySearch='name'
                />
              </Col>
              <Col xxl={6} xl={4} sm={6}>
                <Input label='Tên thuộc tính' name='name' placeholder='Nhập tên'></Input>
              </Col>
              <Col xxl={10} xl={8} sm={12}>
                <Input label='Mô tả' name='description' placeholder='Nhập tên'></Input>
              </Col>
              <Col xxl={4} xl={6} sm={6} className='flex justify-end'>
                <Button htmlType='submit' type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Lưu
                </Button>
                <Button onClick={handleSearch} type='primary' className='m-2' style={{ marginRight: '1rem' }}>
                  Tìm kiếm
                </Button>
              </Col>
            </Row>
          </div>
          <div className='px-2'>
            <FlexTable
              height={'calc(100vh - 245px)'}
              rowKey={(record, index) => `${record.id}${index}`}
              columns={columns}
              dataSource={listData.content?.map((e, index) => ({
                ...e,
                key: index + 1
              }))}
              pagination={{
                total: listData.total,
                current: query.page + 1,
                pageSize: query.size,
                onChange: (page, size) => handleChangePage(page, size)
              }}
              loading={loading}
            />
          </div>
          <div
            style={{
              border: '2px solid #ccc',
              padding: '10px',
              width: '50%',
              margin: '0 auto'
            }}
          >
            {extendReturn(listData.content)}
          </div>
        </Form>
      </Container>
    </>
  );
};

export default ConfigDynamicField;
