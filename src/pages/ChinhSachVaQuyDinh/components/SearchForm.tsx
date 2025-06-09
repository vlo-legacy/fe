import { Col, Form, Row } from 'antd';
import { PolicyProps, SearchFormsProps } from '../type';
import { Button, DateRangePicker, Input, Select } from '@/components/Atoms';
import { pastRangePresets } from '@/constants/common';
import { disabledFutureDate } from '@/utilities/date';

const SearchForm: React.FC<SearchFormsProps> = ({ onSearch, onAdd }) => {
  const [form] = Form.useForm<PolicyProps>();
  return (
    <Form layout='vertical' onFinish={onSearch} form={form}>
      <div className='flex flex-col gap-2 p-2'>
        <Row gutter={[8, 8]}>
          <Col xxl={6} xl={6} sm={6}>
            <Input label='Từ khóa' name='keySearch' placeholder='Nhập từ khóa...' />
          </Col>
          <Col xxl={4} xl={4} sm={4}>
            <Input label='Version' name='version' placeholder='Nhập version...' />
          </Col>
          <Col xxl={4} xl={4} sm={4}>
            <Select
              label='Trạng thái'
              placeholder='Nhập trạng thái...'
              name='isActive'
              allowClear={true}
              showSearch={true}
              options={[
                { value: 'true', name: 'Đang áp dụng' },
                { value: 'false', name: 'Ngừng áp dụng' }
              ]}
              fieldNames={{
                value: 'value',
                label: 'name'
              }}
            ></Select>
          </Col>
          <Col xxl={6} xl={6} sm={6}>
            <DateRangePicker
              name='date'
              label='Ngày tạo'
              disabledDate={disabledFutureDate}
              placeholder={['Từ ngày', 'Đến ngày']}
              presets={pastRangePresets}
            />
          </Col>
          <Col xxl={4} xl={4} sm={4} className='flex justify-end' style={{ marginTop: 7 }}>
            <Button htmlType='submit' type='primary' style={{ marginRight: '1rem' }}>
              Tìm kiếm
            </Button>
          </Col>
        </Row>
        <Row gutter={[8, 8]}>
          <Col span={24} className='flex justify-end'>
            <div>
              <Button htmlType='button' type='primary' style={{ marginRight: '1rem' }}>
                Tải về danh sách
              </Button>
              <Button htmlType='button' type='primary' style={{ marginRight: '1rem' }} onClick={onAdd}>
                Thêm mới
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </Form>
  );
};

export default SearchForm;
