import { Reducer, useEffect, useReducer, useRef, useState } from 'react';
import CaretDownOutlined from '@ant-design/icons/lib/icons/CaretDownOutlined';
import CloseOutlined from '@ant-design/icons/lib/icons/CloseOutlined';
import LoadingOutlined from '@ant-design/icons/lib/icons/LoadingOutlined';
import { RefSelectProps, Select, Spin, Tooltip } from 'antd';
import { debounce, get } from 'lodash';
import { DisplayValueType } from 'rc-select/lib/interface';
import { EachElement } from '../EachElement';
import { BaseInfiniteSelectProps, InfiniteSelectAction, InfiniteSelectState } from './types';
import { categoryHttp } from '@/service';
import { Category } from '@/service/API/category';
import { omitNil } from '@/utilities/object';
import { PAGE_SIZE, getTotalPages } from '@/utilities/pagination';

const initialState: InfiniteSelectState = {
  page: 0,
  searchValue: undefined,
  options: [],
  totalPages: 0,
  value: [],
  multiple: ''
};

const initConfig = {
  source: 'data.content',
  valueField: 'id',
  labelField: 'name',
  totalField: 'data.total'
};
function reducer(state: InfiniteSelectState, action: InfiniteSelectAction): InfiniteSelectState {
  const { payload, type } = action;
  switch (type) {
    case 'INIT': {
      return {
        ...state,
        ...(payload.options && { options: payload.options })
      };
    }
    case 'FETCH': {
      return {
        ...state,
        ...(payload.totalPages && { totalPages: payload.totalPages })
      };
    }
    case 'FETCH_MORE': {
      return {
        ...state,
        page: state.page + 1,
        ...(payload.options && { options: payload.options })
      };
    }
    case 'SEARCH_VALUE': {
      return {
        ...state,
        page: 0,
        searchValue: payload.searchValue,
        ...(payload.options && { options: payload.options })
      };
    }
    case 'GET_DETAIL': {
      return {
        ...state,
        page: 0,
        totalPages: 0,
        ...(payload.options && { options: payload.options })
      };
    }
    case 'RESET': {
      return {
        ...state,
        page: 0,
        searchValue: undefined,
        ...(payload.options && { options: payload.options })
      };
    }
    default: {
      return {
        ...initialState
      };
    }
  }
}
const getList = (params: { page?: number; size?: number }, url: string) => {
  const { page = 0, size = 1000 } = params || {};
  return categoryHttp.get<Service.PageResponse<Category>>({
    url: url,
    params: { page, size }
  });
};

const mapDataToOptions = (dataSource: any[], labelField: string, valueField: string, arrValue?: any[]) => {
  if (arrValue && arrValue.length > 0) {
    return dataSource
      .filter((el: any) => !arrValue.some((e) => e.id === el.id))
      .map((item: any) => ({
        label: item[labelField],
        value: item[valueField],
        fullData: item
      }));
  } else {
    return dataSource.map((item: any) => ({
      label: item[labelField],
      value: item[valueField],
      fullData: item
    }));
  }
};
export const AntInfiniteSelect: React.FC<BaseInfiniteSelectProps> = ({
  config = { ...initConfig },
  defaultValue,
  urlList,
  clearIconSize = 18,
  mode,
  ...rest
}) => {
  const [state, dispatch] = useReducer<Reducer<InfiniteSelectState, InfiniteSelectAction>>(reducer, {
    ...initialState,
    value: defaultValue
  });

  const {
    labelField: currentLabelField,
    source: currentSource,
    totalField: currentTotalField,
    valueField: currentValueField
  } = config;

  const labelField = currentLabelField ?? initConfig.labelField;
  const source = currentSource ?? initConfig.source;
  const totalField = currentTotalField ?? initConfig.totalField;
  const valueField = currentValueField ?? initConfig.valueField;
  const labelDetailField = initConfig.labelField;
  const valueDetailField = initConfig.valueField;
  const { value, options, page, totalPages, searchValue } = state;
  const [loading, setLoading] = useState(false);
  const selectRef = useRef<RefSelectProps>(null);
  useEffect(() => {
    if (!urlList) return;
    const initData = async () => {
      const res = await fetchData({ pg: 0 });
      if (!res) return;
      dispatch({
        type: 'INIT',
        payload: {
          options:
            value?.length > 0
              ? [
                ...value.map((e) => ({ label: e[labelDetailField], value: e[valueDetailField], fullData: e })),
                ...mapDataToOptions(get(res, source), labelField, valueField, value)
              ]
              : [...mapDataToOptions(get(res, source), labelField, valueField, value)]
        }
      });
    };
    initData();
  }, [urlList]);
  const fetchMore = async (target: HTMLElement) => {
    if (target.scrollTop + target.offsetHeight < target.scrollHeight) return;

    if (totalPages === page + 1) return;

    setLoading(true);

    const res = await fetchData({ pg: page + 1, keySearch: searchValue });
    if (!res) return;
    dispatch({
      type: 'FETCH_MORE',
      payload: {
        options: [...state.options, ...mapDataToOptions(get(res, source), labelField, valueField, value)]
      }
    });
    setLoading(false);
  };

  const handleSearch = debounce(async (query: string) => {
    const res = await fetchData({ pg: 0, keySearch: query });

    if (!res) return;

    const opts = mapDataToOptions(get(res, source), labelField, valueField);
    dispatch({
      type: 'SEARCH_VALUE',
      payload: {
        searchValue: query,
        options: opts
      }
    });

    opts?.[0]?.value && selectRef.current?.scrollTo({ key: opts?.[0]?.value, align: 'top', offset: 0 });
  }, 1000);

  const fetchData = async ({ pg, keySearch }: { pg: number; keySearch?: string }) => {
    try {
      setLoading(true);
      const res = await getList(
        omitNil({
          page: pg,
          size: PAGE_SIZE,
          keySearch: keySearch
        }),
        urlList
      );

      if (getTotalPages(get(res, totalField)) === state.totalPages) return res;

      dispatch({
        type: 'FETCH',
        payload: {
          totalPages: getTotalPages(get(res, totalField))
        }
      });
      return res;
    } catch (_) {
      //
    } finally {
      setLoading(false);
    }
    return undefined;
  };

  const reset = async () => {
    const res = await fetchData({ pg: 0 });
    if (!res) return;
    dispatch({
      type: 'RESET',
      payload: {
        options: mapDataToOptions(get(res, source), labelField, valueField)
      }
    });
  };

  const suffixIcon = loading ? (
    <LoadingOutlined style={{ fontSize: clearIconSize }} />
  ) : (
    <CaretDownOutlined
      aria-label='down'
      className='anticon-down ant-select-suffix'
      style={{ fontSize: clearIconSize }}
    />
  );
  function renderMaxTagPlaceholder(omittedValues: DisplayValueType[]) {
    return (
      <Tooltip
        title={
          <ul className='m-0 ps-4'>
            <EachElement of={omittedValues} render={(item, index) => <li key={index}>{item?.label}</li>} />
          </ul>
        }
      >
        +{omittedValues.length}...
      </Tooltip>
    );
  }
  return (
    <Select
      mode={mode}
      ref={selectRef}
      listHeight={200}
      style={{ width: '100%' }}
      notFoundContent={loading ? <Spin size='small' /> : 'Không có dữ liệu'}
      suffixIcon={suffixIcon}
      allowClear={{ clearIcon: <CloseOutlined style={{ fontSize: clearIconSize }} /> }}
      {...rest}
      defaultValue={value?.map((e) => e[valueField]) || []}
      showSearch
      filterOption={false}
      loading={loading}
      maxTagCount={mode == 'multiple' ? 'responsive' : undefined}
      maxTagPlaceholder={renderMaxTagPlaceholder}
      onPopupScroll={(e) => {
        if (loading) return;
        fetchMore(e.currentTarget);
      }}
      onClear={() => {
        reset();
        rest.onClear && rest.onClear();
      }}
      onSearch={handleSearch}
    >
      {loading && options.length > 0 && (
        <Select.Option>
          <Spin size='small' />
        </Select.Option>
      )}
      {options.map((item) => (
        <Select.Option key={item.value} value={item.value} fullData={item.fullData}>
          {item.label}
        </Select.Option>
      ))}
      {loading && (
        <Select.Option>
          <Spin size='small' />
        </Select.Option>
      )}
    </Select>
  );
};
