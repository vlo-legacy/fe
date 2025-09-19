import { useEffect, useState } from 'react';

const availableLabels = [
  {
    label: 'Bình thường',
    value: '0'
  },
  {
    label: 'Spam',
    value: '1'
  },
  {
    label: 'Lừa đảo',
    value: '2'
  },
  {
    label: 'Đáng ngờ',
    value: '3'
  },
  {
    label: 'Không xác định',
    value: '4'
  }
];

export const useLabelsManagement = (initialLabels?: string, id?: string) => {
  const [selectedLabels, setSelectedLabels] = useState<{ value: string; label: string }>();

  useEffect(() => {
    if (initialLabels) {
      setSelectedLabels(availableLabels.find((label) => label.value === initialLabels));
    } else {
      setSelectedLabels(undefined);
    }
  }, [initialLabels, id]);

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
