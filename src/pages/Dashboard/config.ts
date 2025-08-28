import { SpamReportTypeEnums } from '@/constants/enums';

export const DEFAULT_SPAM_REPORT_TYPE = [
  {
    label: SpamReportTypeEnums.Scam,
    value: 0
  },
  {
    label: SpamReportTypeEnums.Spam,
    value: 0
  },
  {
    label: SpamReportTypeEnums.Advertising,
    value: 0
  }
];
