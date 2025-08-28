export interface PhoneReportResponse {
  id: string;
  phone: string;
  report_count: number;
  score: number;
  full_name?: string;
  spam_label?: string;
  user_id?: string;
}

export interface PhoneReportParams extends Param.PageParams {
  phone?: string;
}

export interface UpdatePhoneReportPayload {
  block_level?: string;
  labels?: string[];
  note?: string;
}

export interface SpamLabelResponse {
  id: string;
  phone: string;
  label: string;
  note: string;
  moderatorId: string;
  createdAt: string;
}

export interface ModerateSpamLabelParams {
  phone: string;
  label: string;
  note?: string;
}

export interface PhoneReportByPhoneResponse {
  id: string;
  phone: string;
  suggest_name: string;
  report_type: string;
  description: string;
  reporter_user_id: string;
  created_at: string;
  annoyance_code: string;
  reporter_name?: string;
  annoyance_severity: number;
}
