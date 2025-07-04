export interface SpamCategory {
  value: string;
  label: string;
  color: string;
  examples: string[];
}

export interface Evidence {
  type: string;
  url?: string;
  duration?: string;
  content?: string;
}

export interface Report {
  name: string;
  phone: string;
  time: string;
  reason: string;
}

export interface SimilarNumber {
  number: string;
  similarity: number;
}

export interface CallPattern {
  frequency: string;
  duration: string;
  timeRange: string;
}

export interface PendingReview {
  id: number;
  number: string;
  category: string;
  reports: number;
  confidence: number;
  priority: string;
  submittedAt: string;
  submittedBy: string;
  description: string;
  evidence: Evidence[];
  reportedBy: Report[];
  similarNumbers: SimilarNumber[];
  callPattern: CallPattern;
  needMoreInfo: boolean;
  requestedInfo?: string[];
}
