import React, { useEffect, useState } from 'react';
import {
  BankOutlined,
  CreditCardOutlined,
  FileTextOutlined,
  SaveOutlined,
  SearchOutlined,
  UserOutlined
} from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Empty,
  Form,
  Input,
  Row,
  Select,
  Space,
  Spin,
  Tabs,
  Tag,
  Typography,
  notification
} from 'antd';
import { useLabelsManagement } from './hooks/useLabelBankAccount';
import { Container, Textarea } from '@/components/Atoms';
import { DEFAULT_PAGE_PARAMS } from '@/constants/common';
import { QuanLyDuyetBaoCaoTKNHApi } from '@/service/API';
import { formatDateTime } from '@/utilities/date';

const { Text, Title } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;

const getStatusBadge = (classification: string) => {
  switch (classification) {
    case '0':
      return <Badge status='default' text={<Space>Bình thường</Space>} />;
    case '1':
      return <Badge status='error' text={<Space>Spam</Space>} />;
    case '2':
      return <Badge status='error' text={<Space>Lừa đảo</Space>} />;
    case '3':
      return <Badge status='warning' text={<Space>Đáng ngờ</Space>} />;
    default:
      return <Badge status='default' text={<Space>Không xác định</Space>} />;
  }
};

const getReportTypeBadge = (type: number) => {
  switch (type) {
    case 1:
      return <Tag color='red'>Lừa đảo</Tag>;
    case 2:
      return <Tag color='orange'>Spam</Tag>;
    case 3:
      return <Tag color='purple'>Đáng ngờ</Tag>;
    default:
      return <Tag>{type}</Tag>;
  }
};

const BankAccountReportsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState<QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse>();
  const [loading, setLoading] = useState(false);
  const [bankAccountReports, setBankAccountReports] = useState<QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse[]>(
    []
  );
  const [countSameReport, setCountSameReport] = useState(0);
  const [userReport, setUserReport] = useState<QuanLyDuyetBaoCaoTKNHApi.UserReportResponse[]>([]);

  const { selectedLabels, availableLabels, setLabels } = useLabelsManagement(selectedReport?.classification);
  const [form] = Form.useForm();

  const handleLabelClick = (label: { value: string; label: string }) => {
    setLabels(label.value);
  };

  const handleUpdateLabelBankAccountReport = () => {
    if (!selectedReport?.id || !selectedLabels?.value) return;
    form.validateFields().then((values) => {
      postUpdateLabelBankAccountReport({
        id: selectedReport.id,
        label: selectedLabels?.value,
        reason: values.reason
      });
    });
  };

  useEffect(() => {
    fetchBankAccountReports({ page: 0, size: DEFAULT_PAGE_PARAMS.size });
  }, []);

  useEffect(() => {
    if (selectedReport) {
      fetchCountSameReport(selectedReport.account_number, selectedReport.bank_id, selectedReport.id);
      fetchUserReport(selectedReport.account_number, selectedReport.bank_id);
    }
  }, [selectedReport]);

  const fetchBankAccountReports = async (params: Param.PageParams) => {
    try {
      const res = await QuanLyDuyetBaoCaoTKNHApi.getBankAccountReports(params);
      if (res.data) {
        setBankAccountReports(res.data.content);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const fetchCountSameReport = async (account_number: string, bank_id: string, id: string) => {
    try {
      if (!account_number || !bank_id || !id) return;
      setLoading(true);

      const res = await QuanLyDuyetBaoCaoTKNHApi.getCountSameReport({
        accountNumber: account_number,
        bankId: bank_id,
        id: id
      });
      if (res.data) {
        setCountSameReport(res.data.content ?? 0);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const fetchUserReport = async (account_number: string, bank_id: string) => {
    try {
      if (!account_number || !bank_id) return;
      setLoading(true);

      const res = await QuanLyDuyetBaoCaoTKNHApi.getUserReport(account_number, bank_id);
      if (res.data) {
        setUserReport(res.data.content);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const postUpdateLabelBankAccountReport = async (
    data: QuanLyDuyetBaoCaoTKNHApi.UpdateLabelBankAccountReportRequest
  ) => {
    try {
      if (!data.id || !data.label) return;
      setLoading(true);

      const res = await QuanLyDuyetBaoCaoTKNHApi.updateLabelBankAccountReport(data);
      if (res) {
        notification.success({
          message: 'Đã lưu thay đổi thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div className='h-full flex flex-row p-3 pt-0 space-y-6 overflow-auto '>
        {/* Left Panel - Reports List */}
        <div
          style={{
            width: '33.33%',
            backgroundColor: 'white',
            borderRight: '1px solid #d9d9d9',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div style={{ padding: '16px', borderBottom: '1px solid #d9d9d9' }}>
            <Title level={4} style={{ marginBottom: '16px' }}>
              Duyệt báo cáo tài khoản ngân hàng
            </Title>

            {/* Search */}
            <Input
              placeholder='Tìm kiếm báo cáo...'
              prefix={<SearchOutlined />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ marginBottom: '16px' }}
            />

            {/* Filters */}
            <Row gutter={8} style={{ marginBottom: '16px' }}>
              <Col span={24}>
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  placeholder='Trạng thái'
                  style={{ width: '100%' }}
                >
                  <Option value='all'>Tất cả</Option>
                  <Option value='pending'>Chờ duyệt</Option>
                  <Option value='reviewing'>Đang xem xét</Option>
                  <Option value='approved'>Đã duyệt</Option>
                  <Option value='rejected'>Từ chối</Option>
                </Select>
              </Col>
            </Row>
          </div>

          {/* Reports List */}
          {!loading ? (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {bankAccountReports.map((report) => (
                <div
                  key={report.id}
                  style={{
                    padding: '16px',
                    borderBottom: '1px solid #f0f0f0',
                    cursor: 'pointer',
                    backgroundColor: selectedReport?.id === report.id ? '#e6f7ff' : 'transparent',
                    borderLeft: selectedReport?.id === report.id ? '4px solid #1890ff' : 'none'
                  }}
                  onClick={() => setSelectedReport(report)}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px'
                    }}
                  >
                    <Space>
                      <CreditCardOutlined />
                      <Text strong>{report.account_number}</Text>
                      <Text type='secondary'>({report.bank_code})</Text>
                    </Space>
                    {getStatusBadge(report.classification)}
                  </div>

                  <Space direction='vertical' size='small' style={{ width: '100%' }}>
                    <Space>
                      <UserOutlined />
                      <Text>{report.account_name}</Text>
                    </Space>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {/* {getReportTypeBadge(report.report_type)} */}
                      <Text type='secondary' style={{ fontSize: '12px' }}>
                        {formatDateTime(report.created_at)}
                      </Text>
                    </div>
                  </Space>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <Spin />
            </div>
          )}
        </div>

        {/* Right Panel - Report Details */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }} className='bg-white'>
          {selectedReport ? (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <div style={{ padding: '24px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px'
                  }}
                >
                  <div>
                    <Title level={2}>
                      <CreditCardOutlined /> {selectedReport?.account_number}
                    </Title>
                    <Text type='secondary'>
                      Báo cáo về tài khoản {selectedReport?.account_number} ({selectedReport?.bank_name})
                    </Text>
                  </div>
                </div>

                <Tabs defaultActiveKey='overview'>
                  <TabPane tab='Tổng quan' key='overview'>
                    <Row gutter={[16, 16]}>
                      <Col span={12}>
                        <Card title='Tài khoản bị báo cáo' size='small'>
                          <Space direction='vertical' style={{ width: '100%' }}>
                            <Space>
                              <CreditCardOutlined />
                              <Text strong>Số tài khoản:</Text>
                              <Text>{selectedReport?.account_number}</Text>
                            </Space>
                            <Space>
                              <BankOutlined />
                              <Text strong>Ngân hàng:</Text>
                              <Text>{selectedReport?.bank_name}</Text>
                            </Space>
                            <Space>
                              <UserOutlined />
                              <Text strong>Chủ tài khoản:</Text>
                              <Text>{selectedReport?.account_name}</Text>
                            </Space>
                          </Space>
                        </Card>
                      </Col>
                      <Col span={12}>
                        <Card title='Thông tin báo cáo' size='small'>
                          <Space direction='vertical' style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Text strong>Loại báo cáo:</Text>
                              {getReportTypeBadge(1)}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Text strong>Ngày báo cáo:</Text>
                              <Text>{new Date(selectedReport.created_at).toLocaleDateString('vi-VN')}</Text>
                            </div>
                            <Space>
                              <Text strong>Báo cáo tương tự:</Text>
                              <Tag>{countSameReport}</Tag>
                            </Space>
                          </Space>
                        </Card>
                      </Col>
                    </Row>

                    <Card size='small' className='mt-4'>
                      <Form form={form} className='space-y-4'>
                        <Text strong className='text-base'>
                          Nhãn dán cảnh báo ({selectedLabels ? selectedLabels.label : 'Chưa chọn'})
                        </Text>

                        {/* Selected Labels Display */}
                        <div className='space-y-3'>
                          {/* Label Selection Interface */}
                          <div className='border rounded-lg p-4 bg-gray-50'>
                            <div className='text-sm font-medium mb-3'>Chọn một nhãn dán:</div>
                            <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-4'>
                              {availableLabels.map((label) => {
                                const isSelected = selectedLabels?.value === label.value;
                                return (
                                  <button
                                    key={label.value}
                                    onClick={() => handleLabelClick(label)}
                                    className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                                      isSelected
                                        ? 'border-red-300 bg-red-50 text-red-700'
                                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                    }`}
                                  >
                                    <div className='flex items-center justify-between'>
                                      <span>{label.label}</span>
                                      {isSelected && (
                                        <div className='w-5 h-5 bg-red-400 rounded-full flex items-center justify-center'>
                                          <span className='text-white text-xs'>✓</span>
                                        </div>
                                      )}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className='text-xs text-gray-500'>
                            Chỉ có thể chọn một nhãn dán cho tài khoản này. Nhãn dán sẽ hiển thị cho người dùng khi họ
                            tra cứu số này.
                          </div>

                          <div className='space-y-2'>
                            <Textarea label='Ghi chú' name='reason' rows={3} placeholder='Nhập ghi chú...' />
                          </div>
                        </div>

                        <Button
                          type='primary'
                          icon={<SaveOutlined />}
                          className='w-full'
                          disabled={!selectedLabels}
                          onClick={handleUpdateLabelBankAccountReport}
                        >
                          {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                        </Button>
                      </Form>
                    </Card>
                  </TabPane>

                  <TabPane tab='Lượt báo cáo' key='report-history'>
                    <Card
                      title={
                        <Space>
                          <FileTextOutlined />
                          Báo cáo từ người dùng
                        </Space>
                      }
                    >
                      <div className='space-y-4'>
                        {userReport?.map((user, index) => (
                          <div key={index} className='border rounded-lg p-4'>
                            <div className='flex items-start gap-4'>
                              <Avatar size={40}>{user.full_name.charAt(0)}</Avatar>
                              <div className='flex-1'>
                                <div className='flex items-center justify-between mb-2'>
                                  <div>
                                    <div className='font-medium'>{user.full_name}</div>
                                    <div className='text-sm text-gray-500'>{user.phone_number}</div>
                                  </div>
                                  <div className='text-sm text-gray-500'>{formatDateTime(user.created_at)}</div>
                                </div>

                                <div className='text-sm'>{user.description}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </TabPane>
                </Tabs>
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Empty
                image={<FileTextOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />}
                description={
                  <div style={{ textAlign: 'center' }}>
                    <Title level={4}>Chọn một báo cáo để xem chi tiết</Title>
                    <Text type='secondary'>
                      Chọn báo cáo từ danh sách bên trái để xem thông tin chi tiết và thực hiện duyệt
                    </Text>
                  </div>
                }
              />
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default BankAccountReportsPage;
