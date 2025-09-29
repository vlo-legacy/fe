import { useEffect, useState } from 'react';
import { SyncOutlined } from '@ant-design/icons';
import { Card, Table, TableColumnsType, Tag, Tooltip } from 'antd';
import { bodyParser, getOtpType } from '../helper';
import { Button } from '@/components/Atoms';
import { BUTTON_KEY } from '@/config';
import { OTP_STATUS_OPTIONS } from '@/constants/common';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { GetOtpsParams, OTP } from '@/service/API/QuanLyTaiKhoan/type';
import { formatDateTime } from '@/utilities/date';

export default function OptTab({ phoneNumber }: { phoneNumber: string }) {
  const [otps, setOtps] = useState<OTP[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState<GetOtpsParams>({
    phoneNumber: phoneNumber,
    page: 1,
    limit: 5
  });

  const columns: TableColumnsType<OTP> = [
    {
      title: 'Mã OTP',
      dataIndex: 'body',
      render(value, _) {
        return <span>{bodyParser(value)?.Code}</span>;
      }
    },
    {
      title: 'Loại',
      dataIndex: 'templateType',
      render(value, _) {
        return <span>{getOtpType(value)}</span>;
      }
    },
    {
      title: 'Kênh',
      dataIndex: 'type',
      render(value, _) {
        return <span>{value === 1 ? 'Email' : 'SMS'}</span>;
      }
    },
    {
      title: 'Tạo lúc',
      dataIndex: 'createdAt',
      render(value, _) {
        return <span>{formatDateTime(value)}</span>;
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render(value, _) {
        const status = OTP_STATUS_OPTIONS.find((item) => item.value === value);
        return <Tag color={status?.color}>{status?.label}</Tag>;
      }
    }
  ];

  useEffect(() => {
    fetchOtps();
  }, [params]);

  const fetchOtps = async () => {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.getOtps(params);
      setOtps(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      extra={
        <Tooltip title='Làm mới'>
          <Button icon={<SyncOutlined />} onClick={fetchOtps} permissionKey={BUTTON_KEY.VIEW} />
        </Tooltip>
      }
    >
      <Table
        columns={columns}
        dataSource={otps}
        loading={loading}
        pagination={{
          pageSize: params.limit,
          current: params.page,
          total: total
        }}
        onChange={(pagination) => setParams({ ...params, page: pagination.current || 1 })}
      />
    </Card>
  );
}
