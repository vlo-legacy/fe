import { useEffect, useState } from 'react';
import { Card, Table, TableColumnsType } from 'antd';
import { QuanLySpamApi } from '@/service/API';
import { formatDate } from '@/utilities/date';

const ReportTab = ({ phoneNumber }: { phoneNumber: string }) => {
  const [reports, setReports] = useState<QuanLySpamApi.PhoneReportByPhoneResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState<QuanLySpamApi.PhoneReportParams>({
    phone: phoneNumber,
    page: 0,
    size: 5
  });

  const columns: TableColumnsType<QuanLySpamApi.PhoneReportByPhoneResponse> = [
    {
      title: 'Tên người báo cáo',
      dataIndex: 'reporter_name',
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Loại',
      dataIndex: 'report_type',
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Ngày báo cáo',
      dataIndex: 'created_at',
      render(value, _) {
        return <span>{formatDate(value)}</span>;
      }
    }
  ];

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await QuanLySpamApi.getReportsByPhone(params);
      if (res.data) {
        setReports(res.data.content);
        setTotal(res.data.total);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [params, phoneNumber]);

  return (
    <Card>
      <Table
        columns={columns}
        dataSource={reports}
        loading={loading}
        pagination={{
          total,
          pageSize: params.size,
          current: params.page + 1
        }}
        onChange={(pagination) => setParams({ ...params, page: pagination.current || 0 })}
      />
    </Card>
  );
};

export default ReportTab;
