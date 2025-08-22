// Helper functions for score classification
export const getScoreLevel = (score: number) => {
  if (score < 0.4) return 'low';
  if (score < 0.6) return 'medium';
  return 'high';
};

export const getScoreColor = (score: number) => {
  const level = getScoreLevel(score);
  switch (level) {
    case 'low':
      return '#10b981'; // green-400
    case 'medium':
      return '#f59e0b'; // yellow-400
    case 'high':
      return '#ef4444'; // red-400
    default:
      return '#6b7280'; // gray-400
  }
};

export const getScoreBgColor = (score: number) => {
  const level = getScoreLevel(score);
  switch (level) {
    case 'low':
      return 'bg-green-400';
    case 'medium':
      return 'bg-yellow-400';
    case 'high':
      return 'bg-red-400';
    default:
      return 'bg-gray-400';
  }
};

export const isHighRisk = (score: number) => score > 0.6;
