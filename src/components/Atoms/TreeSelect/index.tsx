import React, { useState } from 'react';
import { Form, Tooltip, TreeSelect, TreeSelectProps } from 'antd';
import { Rule } from 'antd/es/form';
import { NamePath } from 'antd/es/form/interface';
import { FormItemProps } from 'antd/lib';
import { AntTreeNode } from 'antd/lib/tree';
import { DisplayValueType } from 'rc-select/lib/interface';
import { EachElement } from '../EachElement';
import Label from '../Label';
import './index.less';
import { generateRequiredRules } from '@/utilities/form/rules/common';

export interface BaseTreeSelectProps extends TreeSelectProps {
  width?: number | string;
  keySearch?: string;
  label: string;
  name?: string | number | (string | number)[];
  clearIconSize?: number | string;
  required?: boolean;
  rules?: Rule[];
  initialValue?: FormItemProps['initialValue'];
  validateTrigger?: string | string[] | false;
  validateDebounce?: number;
  validateFirst?: boolean | 'parallel';
  dependencies?: NamePath[];
  restField?: FormItemProps;
  options: any[];
  showParentName?: boolean;
  showCheckBox?: boolean;
  styles?: any;
  onChange?: any;
}

export const Treeselect: React.FC<BaseTreeSelectProps> = ({
  width = '100%',
  keySearch = 'label',
  label,
  name,
  required = false,
  rules,
  initialValue,
  validateTrigger,
  validateDebounce,
  validateFirst = true,
  dependencies,
  restField,
  options,
  ...rest
}) => {
  return (
    <Form.Item
      name={name}
      rules={generateRequiredRules(required, rules)}
      className='m-0'
      initialValue={initialValue}
      validateTrigger={validateTrigger}
      validateDebounce={validateDebounce}
      validateFirst={validateFirst}
      dependencies={dependencies}
      {...restField}
    >
      <TreeselectBase
        options={options}
        style={{ width: width }}
        name={name}
        label={label}
        keySearch={keySearch}
        required={required}
        {...rest}
      />
    </Form.Item>
  );
};
const TreeselectBase: React.FC<BaseTreeSelectProps> = (props) => {
  const {
    multiple,
    options,
    placeholder,
    onChange,
    defaultValue,
    label,
    required,
    showParentName,
    allowClear,
    showCheckBox,
    keySearch = 'name',
    disabled = false,
    styles,
    name,
    value: propValue // Thêm prop này để nhận giá trị từ form
  } = props;
  const [newOptions, setNewOptions] = useState<AntTreeNode[]>(options);
  const [prefix, setPrefix] = useState<string>('');

  const handleSearch = async (searchValue: string) => {
    // search trong data có sẵn
    const filteredOptions: any[] = [];
    options.forEach((node) => {
      if (node.name.toLowerCase().includes(searchValue.toLowerCase())) {
        filteredOptions.push(node);
      } else {
        const filteredChildren = node.children?.filter((child: any) =>
          child.Name.toLowerCase().includes(searchValue.toLowerCase())
        );
        if (filteredChildren && filteredChildren.length > 0) {
          filteredOptions.push({ ...node, children: filteredChildren });
        }
      }
    });
    // search theo API nếu thư mục cây data nhiều.
    // const response = await getData(`${apiUrl}?search=${searchValue}`);
    setNewOptions(filteredOptions);
  };
  const findParentName = (value: string, nodes: any[], parentName = ''): string => {
    for (const node of nodes) {
      if (node.value === value) {
        return parentName ? `${parentName} > ` : '';
      }
      if (node.children.length > 0) {
        const result = findParentName(value, node.children, node.title);
        if (result) return result;
      }
    }
    return '';
  };
  const handleChange = (newValue: string) => {
    onChange?.(newValue);
    showParentName && setPrefix(findParentName(newValue as string, options, ''));
  };
  const hasValue = true;
  const maxTagCount = multiple ? 'responsive' : undefined;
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
    <Label name={`${name}`} label={label} active={hasValue} required={required}>
      <TreeSelect
        prefix={showParentName ? prefix : ''}
        style={{ width: '100%', ...styles }}
        multiple={multiple}
        value={propValue} // Sử dụng propValue thay cho state nội bộ
        onChange={handleChange}
        treeData={options || newOptions}
        showSearch
        onSearch={handleSearch}
        treeNodeFilterProp={keySearch}
        placeholder={placeholder}
        allowClear={allowClear}
        treeCheckable={showCheckBox}
        disabled={disabled}
        maxTagCount={maxTagCount}
        maxTagPlaceholder={renderMaxTagPlaceholder}
      />
    </Label>
  );
};

export default Treeselect;