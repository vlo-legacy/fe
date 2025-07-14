import React from 'react';
import { Typography } from 'antd';

interface DescriptionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  extra?: React.ReactNode;
}

const DescriptionHeader: React.FC<DescriptionHeaderProps> = ({ title, description, extra, ...rest }) => {
  return (
    <div className='flex justify-between items-center mx-3 mt-3 mb-4' {...rest}>
      <div className='flex flex-col'>
        <Typography.Text className='text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'>
          {title}
        </Typography.Text>
        <Typography.Text className='text-gray-500'>{description}</Typography.Text>
      </div>

      {extra}
    </div>
  );
};

export default DescriptionHeader;
