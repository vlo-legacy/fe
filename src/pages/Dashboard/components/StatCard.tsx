import { StatCardProps } from '../types';
import { formatNumber } from '@/utilities/number';

const StatCard: React.FC<StatCardProps> = ({
  icon,
  mainValue,
  title,
  breakdown,
  description,
  secondaryStatus,
  status
}) => {
  return (
    <div className='p-2.5 rounded-lg border border-gray-500 shadow-lg bg-white h-full overflow-hidden'>
      <div className='flex items-center gap-1.5 mb-1.5'>
        <div className='text-gray-500'>{icon}</div>
        <h3 className='text-gray-700 text-sm font-medium'>{title}</h3>
      </div>

      <div className='flex items-center gap-2 mb-2 mx-2'>
        <div className='text-4xl font-bold'>{formatNumber(mainValue)}</div>

        {status && (
          <div
            className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${
              status.type === 'success'
                ? 'bg-green-100 text-green-700'
                : status.type === 'danger'
                  ? 'bg-red-100 text-red-700'
                  : status.type === 'warning'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-700'
            }`}
          >
            {status.type === 'success' && '↑ '}
            {status.type === 'danger' && '↓ '}
            {status.value && status.value}
            {status.label}
          </div>
        )}

        {secondaryStatus && (
          <div
            className={`ml-1 text-xs font-medium px-1.5 py-0.5 rounded-md ${
              secondaryStatus.type === 'success'
                ? 'bg-green-100 text-green-700'
                : secondaryStatus.type === 'danger'
                  ? 'bg-red-100 text-red-700'
                  : secondaryStatus.type === 'warning'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-700'
            }`}
          >
            {secondaryStatus.label}
          </div>
        )}
      </div>

      {breakdown && (
        <div className={`grid gap-1 my-1.5 grid-flow-col ${'grid-cols-' + breakdown.length}`}>
          {breakdown.map((item, index) => (
            <div key={index} className='text-center'>
              <div className='text-base font-semibold'>{item.value}</div>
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
