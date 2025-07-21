import { ReactNode } from 'react';

export interface StatCardProps {
  title: string;
  icon: ReactNode;
  mainValue: string | number;
  status?: {
    label: string;
    value?: string | number;
    type?: 'success' | 'warning' | 'danger' | 'neutral';
  };
  secondaryStatus?: {
    label: string;
    value?: string | number;
    type?: 'success' | 'warning' | 'danger' | 'neutral';
  };
  breakdown?: Array<{
    label: string;
    value: string | number;
  }>;
  description?: string;
  isLoading?: boolean;
}
