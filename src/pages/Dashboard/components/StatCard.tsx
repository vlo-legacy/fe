import { Skeleton } from 'antd';
import { getStatusBadgeProps } from '../helper';
import { StatCardProps } from '../types';
import { formatNumber } from '@/utilities/number';

const StatCard: React.FC<StatCardProps> = ({
  icon,
  mainValue,
  title,
  breakdown,
  description,
  secondaryStatus,
  status,
  isLoading
}) => {
  return (
    <div className='p-2.5 rounded-lg border shadow-lg bg-white h-full overflow-hidden'>
      <div className='flex items-center gap-1.5 mb-1.5'>
        <div className='text-gray-500'>{icon}</div>
        <h3 className='text-gray-700 text-sm font-medium'>{title}</h3>
      </div>

      <div className='flex items-center gap-2 mb-2 mx-2'>
        <div className='text-4xl font-bold'>
          {isLoading ? <Skeleton.Input size='small' active className='h-5' /> : formatNumber(mainValue)}
        </div>

        {status && (
          <div className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${getStatusBadgeProps(status.type).className}`}>
            {getStatusBadgeProps(status.type).icon}
            {status.value && status.value}
            {status.label}
          </div>
        )}

        {secondaryStatus && (
          <div
            className={`ml-1 text-xs font-medium px-1.5 py-0.5 rounded-md ${getStatusBadgeProps(secondaryStatus.type).className}`}
          >
            {getStatusBadgeProps(secondaryStatus.type).icon}
            {secondaryStatus.label}
          </div>
        )}
      </div>

      {breakdown && (
        <div className={`grid gap-1 my-1.5 grid-flow-col ${'grid-cols-' + breakdown.length}`}>
          {breakdown.map((item, index) => (
            <div key={index} className='text-center'>
              <div className='text-base font-semibold'>
                {isLoading ? <Skeleton.Input active size='small' /> : formatNumber(item.value)}
              </div>
              <div className='text-xs text-gray-500 truncate'>{item.label}</div>
            </div>
          ))}
        </div>
      )}

      {description && <p className='text-xs text-gray-500 mt-3 line-clamp-1'>{description}</p>}
    </div>
  );
};

export default StatCard;
