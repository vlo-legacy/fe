import { useEffect, useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Col, Row, TableColumnsType, Tag } from 'antd';
import Search from 'antd/es/input/Search';
import { DefaultOptionType } from 'antd/es/select';
import DialogBankAccount from './components/DialogBankAccount';
import { getClassificationColor, getClassificationText } from './helper';
import { Button, Container, TableAction } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { ActionEnums } from '@/constants/enums';
import { QuanLyDuyetBaoCaoTKNHApi, QuanLyNganHangApi, QuanLyQuocGiaApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [loading, setLoading] = useState(false);
  const [params, setParams] = useState<QuanLyDuyetBaoCaoTKNHApi.SearchBankAccountReportRequest>({
    page: 0,
    size: PAGE_SIZE
  });
  const [total, setTotal] = useState(0);
  const [banks, setBanks] = useState<QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse[]>([]);
  const [bankAvailable, setBankAvailable] = useState<DefaultOptionType[]>([]);
  const [countriesAvailable, setCountriesAvailable] = useState<DefaultOptionType[]>([]);
  const [dataEdit, setDataEdit] = useState<QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse>();
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);

  const handleOpenDialogCreate = () => {
    setOpen(true);
    setAction(ActionEnums.Add);
    setDataEdit(undefined);
  };

  const handleCloseDialog = (isReload?: boolean) => {
    setOpen(false);
    setDataEdit(undefined);
    if (isReload) {
      const currentParams = { ...params, page: 0, size: PAGE_SIZE };
      setParams(currentParams);
    }
  };

  const fetchBankAccounts = async (params: QuanLyDuyetBaoCaoTKNHApi.SearchBankAccountReportRequest) => {
    try {
      setLoading(true);
      const res = await QuanLyDuyetBaoCaoTKNHApi.getBankAccountReports(params);
      setBanks(res.data.content);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const fetchBanks = async () => {
    try {
      setLoading(true);
      const res = await QuanLyNganHangApi.getBanks({ page: 0, size: 1000 });
      setBankAvailable(
        res.data.content.map((bank) => ({
          label: bank.name,
          value: bank.id
        }))
      );
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const fetchCountries = async () => {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.getCountries({ page: 0, size: 50 });
      setCountriesAvailable(
        res.data.content.map((country) => ({
          label: country.name,
          value: country.code,
          imageUrl: country.imageUrl
        }))
      );
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanks();
    fetchCountries();
  }, []);

  useEffect(() => {
    fetchBankAccounts(params);
  }, [params]);

  const columnConfig: TableColumnsType<QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse> = [
    getColumnIndex(params),
    {
      title: 'Tên ngân hàng',
      dataIndex: 'bank_name',
      key: 'bank_name'
    },
    {
      title: 'Mã ngân hàng',
      dataIndex: 'bank_code',
      key: 'bank_code',
      width: 150
    },
    {
      title: 'Tên tài khoản',
      dataIndex: 'account_name',
      key: 'account_name',
      width: 250
    },
    {
      title: 'Số tài khoản',
      dataIndex: 'account_number',
      key: 'account_number',
      align: 'center',
      width: 250
    },
    {
      title: 'Loại tài khoản',
      dataIndex: 'classification',
      align: 'center',
      key: 'classification',
      width: 170,
      render(value, _) {
        return <Tag color={getClassificationColor(value)}>{getClassificationText(value)}</Tag>;
      }
    },
    {
      title: 'Trạng thái',
      width: 170,
      dataIndex: 'verified',
      align: 'center',
      key: 'verified',
      render(value, _) {
        return <Tag color={value ? 'blue' : 'red'}>{value ? 'Đã xác thực' : 'Chưa xác thực'}</Tag>;
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render(_, record) {
        return (
          <TableAction
            onViewDetail={() => {
              setOpen(true);
              setAction(ActionEnums.View);
              setDataEdit(record);
            }}
          />
        );
      }
    }
  ];

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Danh sách tài khoản ngân hàng'
          description='Quản lý thông tin các tài khoản ngân hàng'
          extra={
            <Button
              type='primary'
              icon={<PlusOutlined />}
              onClick={handleOpenDialogCreate}
              permissionKey={BUTTON_KEY.ADD}
            >
              Thêm tài khoản
            </Button>
          }
          style={{ marginBottom: 0 }}
        />

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search
              placeholder='Nhập số tài khoản tìm kiếm...'
              onSearch={(value) => {
                setParams({ ...params, page: 0, size: PAGE_SIZE, accountNumber: value });
              }}
            />
          </Col>
        </Row>
        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={banks}
            columns={columnConfig as TableColumnsType<any>}
            pagination={{
              current: params.page,
              pageSize: params.size,
              total: total,
              onChange(page, size) {
                setParams({ ...params, page, size });
              }
            }}
          />
        </div>
      </div>

      <DialogBankAccount
        open={open}
        close={handleCloseDialog}
        data={dataEdit}
        action={action}
        bankAvailable={bankAvailable}
        countriesAvailable={countriesAvailable}
      />
    </Container>
  );
};

export default index;
