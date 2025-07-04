import { SpamCategory } from './types';

export const getPriorityStatus = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'error';
    case 'medium':
      return 'warning';
    case 'low':
      return 'success';
    default:
      return 'default';
  }
};

export const getPriorityText = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'Cao';
    case 'medium':
      return 'Trung bình';
    case 'low':
      return 'Thấp';
    default:
      return priority;
  }
};

export const getCategoryInfo = (categoryValue: string, spamCategories: SpamCategory[]) => {
  return spamCategories.find((cat) => cat.value === categoryValue) || spamCategories[0];
};

export const getConfidenceColor = (confidence: number) => {
  if (confidence >= 80) return 'text-red-600';
  if (confidence >= 60) return 'text-yellow-600';
  return 'text-green-600';
};

export const getConfidenceDotColor = (confidence: number) => {
  if (confidence >= 80) return 'bg-red-500';
  if (confidence >= 60) return 'bg-yellow-500';
  return 'bg-green-500';
};
