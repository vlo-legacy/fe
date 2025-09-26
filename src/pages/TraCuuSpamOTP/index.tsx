import { useEffect, useState } from 'react';
import { SearchOutlined, UnlockOutlined } from '@ant-design/icons';
import { Col, Row, TableColumnsType, Tag, Empty, Popconfirm, notification } from 'antd';
import Search from 'antd/es/input/Search';
import { Button, Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { OTP_STATUS_OPTIONS } from '@/constants/common';
import { TraCuuSpamOTPApi, QuanLyTaiKhoanApi  } from '@/service/API';
import { formatDateTime } from '@/utilities/date';
import { bodyParser, getOtpType } from './helper';

interface OTPData {
  id: string;
  status: number;
  type: number;
  recipient: string;
  body: string;
  subject: string;
  templateType: string;
  channel: string;
  sendCount: number;
  createdAt: string;
  updatedAt: string;
}

const index = () => {
  const [loading, setLoading] = useState(false);
  const [spamInfoList, setSpamInfoList] = useState<SpamOTPInfo[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [params, setParams] = useState({
    phoneNumber: '',
  });

  const columns: TableColumnsType = [
    {
      title: 'STT',
      dataIndex: '',
      align: 'center',
      width: 80,
      render(value, _, index) {
        return <span>{index + 1}</span>;
      }
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
      align: 'center',
      width: 150,
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Số lần spam OTP đăng ký',
      dataIndex: 'registrationSpamTime',
      align: 'center',
      width: 120,
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Số lần spam OTP đăng nhập',
      dataIndex: 'loginSpamTime',
      align: 'center',
      width: 120,
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 150,
      render(_, record) {
        return (
          <div className="flex justify-center gap-2">
            <Popconfirm
              title="Xác nhận bỏ chặn OTP"
              description={`Bạn có chắc muốn bỏ chặn OTP cho số ${record.phoneNumber}?`}
              placement="topRight"
              onConfirm={() => handleUnblockSpamOTP(record)}
              okText="Xác nhận"
              cancelText="Hủy"
            >
              <div> {/* Wrap Button in a div */}
                <Button
                  type="primary"
                  size="small"
                  icon={<UnlockOutlined />}
                  className="bg-green-600 hover:bg-green-700 border-green-600 hover:border-green-700"
                  loading={loading}
                >
                  Bỏ chặn
                </Button>
              </div>
            </Popconfirm>
          </div>
        )
      }
    },
  ];

  const handleUnblockSpamOTP = async (record: SpamOTPInfo) => {
    try {
      setLoading(true);
      
      // Validate phone number
      if (!record.phoneNumber) {
        notification.error({
          message: 'Số điện thoại không hợp lệ!'
        });
        return;
      }

      // Call API to unblock spam OTP - sử dụng API có sẵn từ QuanLyTaiKhoanApi
      await QuanLyTaiKhoanApi.unbanOTP(record.phoneNumber);
      
      // Show success notification
      notification.success({
        message: 'Đã bỏ chặn spam OTP thành công',
        description: `Số điện thoại ${record.phoneNumber} đã được bỏ chặn OTP`
      });
      
      // Refresh data to update UI
      refreshSearchResults();
      
    } catch (error) {
      console.error('Error unblocking spam OTP:', error);
      
      // Show error notification
      notification.error({
        message: 'Lỗi khi bỏ chặn OTP',
        description: 'Có lỗi xảy ra khi thực hiện bỏ chặn. Vui lòng thử lại.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    if (!value.trim()) {
      // Nếu search rỗng, reset về trạng thái ban đầu
      setHasSearched(false);
      setSpamInfoList([]);
      return;
    }

    setHasSearched(true);
    setParams({ phoneNumber: value.trim() });
  };

  const validatePhoneNumber = (phone: string): boolean => {
    // Chỉ kiểm tra số điện thoại phải bắt đầu bằng + và có mã quốc gia
    const internationalPhoneRegex = /^\+\d+$/;
    
    const cleanPhone = phone.replace(/\s/g, '');
    
    return internationalPhoneRegex.test(cleanPhone) && cleanPhone.length >= 10; // Tối thiểu 10 ký tự (+xx xxxxxxx)
  };

  const getPhoneValidationMessage = (phone: string): string => {
    if (!phone.trim()) {
      return 'Vui lòng nhập số điện thoại';
    }
    
    if (!phone.startsWith('+')) {
      return 'Số điện thoại phải bắt đầu bằng + và mã quốc gia (VD: +84901234567, +1234567890)';
    }
    
    return 'Số điện thoại không đúng định dạng quốc tế. Vui lòng nhập theo định dạng +[mã quốc gia][số điện thoại]';
  };

  const fetchPhoneNumberSpamOTP = async () => {
    if (!params.phoneNumber) return;

    // Validate phone number format before search
    if (!validatePhoneNumber(params.phoneNumber)) {
      notification.error({
        message: 'Định dạng số điện thoại không hợp lệ',
        description: getPhoneValidationMessage(params.phoneNumber),
        duration: 4
      });
      return;
    }

    try {
      setLoading(true);
      // Lấy tất cả OTP cho số điện thoại này (không phân trang)
      const res = await TraCuuSpamOTPApi.findOtpSpamInfo(params.phoneNumber);
      setSpamInfoList(res && res.data ? [res.data] : []);
    } catch (error) {
      console.error('Error fetching OTP list:', error);
      setSpamInfoList([]);
    } finally {
      setLoading(false);
    }
  };

  const refreshSearchResults = async () => {
    if (!params.phoneNumber) return;

    try {
      setLoading(true);
      // Lấy tất cả OTP cho số điện thoại này (không phân trang)
      const res = await TraCuuSpamOTPApi.findOtpSpamInfo(params.phoneNumber);
      setSpamInfoList(res && res.data ? [res.data] : []);
    } catch (error) {
      console.error('Error fetching search results:', error);
      setSpamInfoList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasSearched && params.phoneNumber) {
      fetchPhoneNumberSpamOTP();
    }
  }, [params, hasSearched]);

  const renderEmptyState = () => {
    if (!hasSearched) {
      return (
        <div className="flex flex-col items-center justify-center py-16">
          <SearchOutlined className="text-6xl text-gray-300 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Tra cứu spam OTP
          </h3>
          <p className="text-gray-500 text-center max-w-md">
            Nhập số điện thoại để tra cứu thông tin OTP spam. 
            Hệ thống sẽ hiển thị tất cả các OTP liên quan đến số điện thoại được tìm kiếm.
          </p>
        </div>
      );
    }

    if (hasSearched && spamInfoList.length === 0 && !loading) {
      return (
        <Empty
          description="Không tìm thấy OTP nào cho số điện thoại này"
          className="py-16"
        />
      );
    }

    return null;
  };

  return (
    <Container>
      <DescriptionHeader
        title="Tra cứu spam OTP"
        description="Tra cứu thông tin OTP spam theo số điện thoại"
      />

      <div className="bg-white rounded-lg shadow-sm">
        {/* Search Section */}
        <div className="p-6 border-b border-gray-200">
          <Row gutter={[16, 16]}>
            <Col xl={8} lg={10} md={12} sm={24} xs={24}>
              <Search
                placeholder="Nhập số điện thoại để tra cứu..."
                allowClear
                onSearch={handleSearch}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full"
                size="large"
              />
            </Col>
            <Col xl={16} lg={14} md={12} sm={24} xs={24}>
              <div className="flex justify-between items-center text-sm text-gray-600 h-full">
                <span>💡 Nhập số điện thoại và nhấn Enter hoặc click tìm kiếm</span>
                {hasSearched && spamInfoList.length > 0 && (
                  <span className="font-medium">
                    Tìm thấy <strong className="text-blue-600">{spamInfoList.length}</strong> kết quả
                  </span>
                )}
              </div>
            </Col>
          </Row>
        </div>

        {/* Table Section */}
        <div className="p-4">
          {!hasSearched || (hasSearched && spamInfoList.length === 0 && !loading) ? (
            renderEmptyState()
          ) : (
            <TableDynamicHeight
              columns={columns}
              dataSource={spamInfoList}
              loading={loading}
              rowKey="phoneNumber"
              pagination={false} // Bỏ pagination
              scroll={{ x: 1200 }}
            />
          )}
        </div>
      </div>
    </Container>
  );
};

export default index;