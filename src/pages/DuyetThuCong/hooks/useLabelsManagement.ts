import { useEffect, useState } from 'react';

const availableLabels = [
  {
    label: 'Spam',
    value: 'SPAM'
  },
  {
    label: 'Quảng cáo',
    value: 'ADVERTISING'
  },
  {
    label: 'Lừa đảo',
    value: 'SCAM'
  },
  {
    label: 'Gọi tự động',
    value: 'ROBOCALL'
  },
  {
    label: 'Bán hàng',
    value: 'TELEMARKETING'
  },
  {
    label: 'Cá nhân',
    value: 'PERSONAL'
  },
  {
    label: 'Doanh nghiệp',
    value: 'BUSINESS'
  }
];

export const useLabelsManagement = (initialLabels?: string) => {
  const [selectedLabels, setSelectedLabels] = useState<{ value: string; label: string }>();

  useEffect(() => {
    if (initialLabels) {
      setSelectedLabels(availableLabels.find((label) => label.value === initialLabels));
    } else {
      setSelectedLabels(undefined);
    }
  }, [initialLabels]);

  const clearAllLabels = () => {
    setSelectedLabels(undefined);
  };

  const setLabels = (value?: string) => {
    if (!value) {
      setSelectedLabels(undefined);
      return;
    }

    const label = availableLabels.find((label) => label.value === value);

    if (label === selectedLabels) {
      setSelectedLabels(undefined);
      return;
    }

    setSelectedLabels(label);
  };

  return {
    selectedLabels,
    availableLabels,
    clearAllLabels,
    setLabels
  };
};
