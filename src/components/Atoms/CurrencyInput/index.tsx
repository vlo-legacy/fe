import React from 'react';
import { InputNumber } from 'antd';

interface CurrencyInputProps {
  value?: number;
  onChange?: (value: number | null) => void;
}

const CurrencyInput: React.FC<CurrencyInputProps> = ({ value, onChange }) => {
  return (
    <InputNumber
      value={value}
      onChange={onChange}
      style={{ width: '100%' }}
      formatter={(val) => (val != null ? `${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '')}
      parser={(val) => {
        const numericString = val ? val.replace(/[.,\s₫]/g, '') : '';
        const number = parseInt(numericString, 10);
        return isNaN(number) ? '' : number;
      }}
    />
  );
};

export default CurrencyInput;
