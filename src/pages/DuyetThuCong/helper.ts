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

export const getScoreBgColor = (score: number, spamLabel?: string) => {
  if (spamLabel) {
    switch (spamLabel) {
      case 'ADVERTISING':
        return 'bg-orange-400';
      case 'SPAM':
        return 'bg-red-400';
      case 'SCAM':
        return 'bg-red-400';
      case 'WARNING':
        return 'bg-yellow-400';
      case 'NORMAL':
        return 'bg-blue-400';
      default:
        return 'bg-gray-400';
    }
  }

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

export const getSpamLabelColor = (spamLabel: string) => {
  switch (spamLabel) {
    case 'UNKNOWN':
      return 'gray';
    case 'ADVERTISING':
      return 'orange';
    case 'SPAM':
      return 'red';
    case 'SCAM':
      return 'red';
    case 'WARNING':
      return 'warning';
    case 'NORMAL':
      return 'blue';
  }

  return 'default';
};

export const isHighRisk = (score: number) => score > 0.6;

export const getBlockLevel = (label?: string) => {
  switch (label) {
    case 'ADVERTISING':
      return 'Cơ bản & Nâng cao';
    case 'SCAM':
      return 'Cơ bản & Nâng cao';
    case 'WARNING':
      return 'Nâng cao';
    case 'SPAM':
      return 'Nâng cao';
    default:
      return '';
  }
};
