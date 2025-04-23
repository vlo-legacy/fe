import { CalendarOutlined, CloseOutlined } from '@ant-design/icons';
import { DatePicker as AntDatePicker, DatePickerProps, Form } from 'antd';
import { Rule } from 'antd/es/form';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import dayjs, { Dayjs } from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import Label from '../Label';
import './index.less';
import { useControllableValue } from '@/hooks';
import { DATE_FORMAT, MONTH_FORMAT, QUARTER_FORMAT, TIME_FORMAT, YEAR_FORMAT } from '@/utilities/date';
import { generateRequiredRules } from '@/utilities/form/rules/common';
import { omitNil } from '@/utilities/object';

dayjs.extend(customParseFormat);

export interface BaseDatePickerProps extends Omit<DatePickerProps<Dayjs>, 'name'> {
  width?: number | string;
  label: string;
  name: string | string[];
  clearIconSize?: number | string;
  required?: boolean;
  rules?: Rule[];
  minDate?: dayjs.Dayjs;
  maxDate?: dayjs.Dayjs;
  disablePast?: boolean;
  disableFuture?: boolean;
}

export const DatePicker: React.FC<BaseDatePickerProps> = ({
  width = '100%',
  label,
  name,
  required = false,
  clearIconSize = 18,
  rules,
  minDate,
  maxDate,
  disablePast,
  disableFuture,
  ...rest
}) => {
  const disabledDate = (current: dayjs.Dayjs) => {
    if (minDate && current < minDate.startOf('day')) return true;
    if (maxDate && current > maxDate.endOf('day')) return true;
    if (disablePast && current < dayjs().startOf('day')) return true;
    if (disableFuture && current > dayjs().endOf('day')) return true;
    return false;
  };

  return (
    <Form.Item name={name} rules={generateRequiredRules(required, rules)} className='m-0'>
      <BaseDatePicker
        width={width}
        name={name}
        label={label}
        required={required}
        clearIconSize={clearIconSize}
        disabledDate={disabledDate}
        {...rest}
      />
    </Form.Item>
  );
};

export const BaseDatePicker: React.FC<BaseDatePickerProps> = ({
  onChange,
  required,
  label,
  name,
  width,
  clearIconSize,
  defaultValue,
  picker,
  ...rest
}) => {
  const [state, setState] = useControllableValue<DatePickerProps['value']>(
    omitNil({ onChange }),
    omitNil({ defaultValue })
  );
  const form = useFormInstance();

  const parseDateInput = (input: string): Dayjs | null => {
    const cleanedInput = input.replace(/[-/]/g, '');
    const day = cleanedInput.substring(0, 2);
    const month = cleanedInput.substring(2, 4);
    const year = cleanedInput.substring(4);

    // if (year.length === 2) {
    //   year = `20${year}`;
    // }

    const formattedDate = `${day}/${month}/${year}`;

    const parsedDate = dayjs(formattedDate, 'DD/MM/YYYY', true);

    if (!parsedDate.isValid()) return null;
    return parsedDate;
  };
  const handleBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (picker == 'date' || !picker) {
      const input = e?.target?.value?.trim();
      if (!input) return;

      const parsedDate = parseDateInput(input);
      setState(parsedDate);
      if (parsedDate) {
        form.setFields([{ name, errors: [] }]);
      } else {
        form.setFields([{ name, errors: ['Ngày không hợp lệ!'] }]);
        setState(null);
      }
    }
  };
  const checkFormat = (format: string | undefined) => {
    switch (format) {
      case 'year':
        return YEAR_FORMAT;
      case 'month':
        return MONTH_FORMAT;
      case 'quarter':
        return QUARTER_FORMAT;
      case 'time':
        return TIME_FORMAT;
      default:
        return DATE_FORMAT;
    }
  };

  return (
    <Label name={`${name}`} label={label} active={true} required={required}>
      <AntDatePicker
        style={{ width }}
        className='gt-date-picker'
        placeholder={checkFormat(picker).toLocaleLowerCase()}
        format={checkFormat(picker)}
        allowClear={{ clearIcon: <CloseOutlined style={{ fontSize: clearIconSize }} /> }}
        suffixIcon={<CalendarOutlined style={{ fontSize: clearIconSize }} />}
        value={state}
        onChange={setState}
        onBlur={handleBlur}
        {...rest}
      />
    </Label>
  );
};
