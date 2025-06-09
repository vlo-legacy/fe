import { useEffect, useState } from 'react';
import { TableColumnsType } from 'antd';
import { omit } from 'lodash';
import DrawerChinhSach from './components/DrawerChinhSach';
import SearchForm from './components/SearchForm';
import { PolicyProps } from './type';
import { Container, FlexTable, TableAction, TextTooltip } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';
import { ChinhSachQuyDinhApi } from '@/service/API';
import { Policy } from '@/service/API/ChinhSachQuyDinh';
import { formatDate, getStartAndEndDateIsoFromDateRange } from '@/utilities/date';
import { omitNil } from '@/utilities/object';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [params, setParams] = useState<ChinhSachQuyDinhApi.SearchPolicyParams>({ page: 0, size: PAGE_SIZE });
  const [total, setTotal] = useState<number>(0);
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [dataDrawer, setDataDrawer] = useState<ChinhSachQuyDinhApi.Policy | null>();
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);

  const onSearch = (policySearch: PolicyProps) => {
    const { size } = params;
    const [startDate, endDate] = policySearch?.date ? getStartAndEndDateIsoFromDateRange(policySearch.date) : [];
    const newValue = { ...omit(policySearch, ['date']), startDate, endDate, size, page: 0 };
    fetchPolicies(newValue);
  };

  const onAdd = () => {
    setOpenDrawer(true);
    setAction(ActionEnums.Add);
  };

  const columnConfig: TableColumnsType<ChinhSachQuyDinhApi.Policy> = [
    {
      title: 'Tên chính sách',
      dataIndex: 'policyName',
      width: 200,
      render(value) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'left'
    },
    {
      title: 'Version',
      dataIndex: 'version',
      width: 100,
      render(value) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      fixed: 'left'
    },
    {
      title: 'Nội dung',
      dataIndex: 'content',
      width: 400,
      render(value) {
        return <TextTooltip>{value}</TextTooltip>;
      }
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdDate',
      width: 120,
      align: 'center',
      render(value) {
        return value && formatDate(value);
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      width: 150,
      render(value) {
        return <TextTooltip>{value === 'true' ? 'Đang áp dụng' : 'Ngừng áp dụng'}</TextTooltip>;
      }
    },
    {
      title: 'Thao tác',
      dataIndex: 'action',
      width: 100,
      fixed: 'right',
      render(_, record) {
        return TableAction({
          onViewDetail: () => {
            setDataDrawer(record);
            setOpenDrawer(true);
            setAction(ActionEnums.View);
          },
          onEdit: () => {
            setDataDrawer(record);
            setOpenDrawer(true);
            setAction(ActionEnums.Edit);
          }
        });
      }
    }
  ];

  const columns: TableColumnsType<ChinhSachQuyDinhApi.Policy> = [getColumnIndex(params), ...columnConfig];

  async function fetchPolicies(paramsArgs: ChinhSachQuyDinhApi.SearchPolicyParams) {
    try {
      setLoading(true);
      const newParams = omitNil({ ...params, ...paramsArgs });

      setParams(newParams);
      const res = await ChinhSachQuyDinhApi.getPolicies(newParams);
      setPolicies(res.data.list);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  const onCloseDrawer = (preLoad?: boolean) => {
    setOpenDrawer(false);
    setDataDrawer(null);
    if (preLoad) {
      fetchPolicies(params);
    }
  };

  useEffect(() => {
    fetchPolicies(params);
  }, []);

  return (
    <Container>
      <div className='flex flex-col gap-2 h-full'>
        <SearchForm onSearch={onSearch} onAdd={onAdd} />
        <div className='flex-1 overflow-auto'>
          <FlexTable
            loading={loading}
            dataSource={policies}
            columns={columns as TableColumnsType<any>}
            pagination={{
              current: params.page,
              pageSize: params.size,
              total: total,
              onChange(page, size) {
                fetchPolicies({ ...params, page, size });
              }
            }}
          />
        </div>
      </div>

      <DrawerChinhSach open={openDrawer} onClose={onCloseDrawer} data={dataDrawer} action={action} />
    </Container>
  );
};

export default index;
