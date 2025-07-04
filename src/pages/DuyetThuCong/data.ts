import { PendingReview, SpamCategory } from './types';

export const spamCategories: SpamCategory[] = [
  {
    value: 'fraud',
    label: 'Lừa đảo',
    color: 'red',
    examples: ['Giả mạo ngân hàng', 'Lừa đảo OTP', 'Giả mạo cơ quan nhà nước']
  },
  {
    value: 'telemarketing',
    label: 'Quảng cáo',
    color: 'orange',
    examples: ['Bất động sản', 'Bảo hiểm', 'Thẻ tín dụng']
  },
  {
    value: 'spam',
    label: 'Spam',
    color: 'volcano',
    examples: ['Tin nhắn rác', 'Cuộc gọi rác', 'Quảng cáo không mong muốn']
  },
  {
    value: 'harassment',
    label: 'Quấy rối',
    color: 'purple',
    examples: ['Gọi liên tục', 'Đe dọa', 'Quấy rối tình dục']
  },
  {
    value: 'robocall',
    label: 'Cuộc gọi tự động',
    color: 'blue',
    examples: ['Bot tự động', 'Tin nhắn tự động', 'IVR spam']
  },
  {
    value: 'phishing',
    label: 'Lừa thông tin',
    color: 'magenta',
    examples: ['Lấy cắp thông tin', 'Fake website', 'Giả mạo ứng dụng']
  }
];

export const pendingReviews: PendingReview[] = [
  {
    id: 1,
    number: '+84901234567',
    category: 'fraud',
    reports: 23,
    confidence: 85,
    priority: 'high',
    submittedAt: '2024-01-15 14:30:00',
    submittedBy: 'Auto Detection',
    description: 'Giả mạo ngân hàng Vietcombank, yêu cầu cung cấp OTP để xác thực giao dịch',
    evidence: [
      { type: 'audio', url: '/audio/call-recording-1.mp3', duration: '2:34' },
      {
        type: 'transcript',
        content:
          'Xin chào, tôi là nhân viên ngân hàng Vietcombank. Tài khoản của anh/chị đang có giao dịch bất thường, vui lòng cung cấp mã OTP để xác thực...'
      },
      { type: 'screenshot', url: '/placeholder.svg?height=200&width=300' }
    ],
    reportedBy: [
      { name: 'Nguyễn Văn A', phone: '+84987654321', time: '14:25', reason: 'Lừa đảo ngân hàng' },
      { name: 'Trần Thị B', phone: '+84912345678', time: '14:28', reason: 'Giả mạo Vietcombank' },
      { name: 'Lê Văn C', phone: '+84923456789', time: '14:30', reason: 'Yêu cầu OTP' },
      { name: 'Lê Văn D', phone: '+84923456332', time: '14:30', reason: 'Lừa đảo' }
    ],
    similarNumbers: [
      { number: '+84901234568', similarity: 95 },
      { number: '+84901234569', similarity: 92 }
    ],
    callPattern: {
      frequency: '15 cuộc gọi/giờ',
      duration: 'Trung bình 3:45',
      timeRange: '9:00 - 17:00'
    },
    needMoreInfo: false
  },
  {
    id: 2,
    number: '+84987654321',
    category: 'telemarketing',
    reports: 12,
    confidence: 72,
    priority: 'medium',
    submittedAt: '2024-01-15 13:15:00',
    submittedBy: 'User Report',
    description: 'Quảng cáo bất động sản liên tục, không nghe từ chối của khách hàng',
    evidence: [
      { type: 'audio', url: '/audio/call-recording-2.mp3', duration: '1:23' },
      {
        type: 'transcript',
        content:
          'Anh/chị có quan tâm đến dự án căn hộ cao cấp tại quận 7 không? Chúng tôi đang có chương trình ưu đãi đặc biệt...'
      }
    ],
    reportedBy: [{ name: 'Phạm Thị D', phone: '+84934567890', time: '13:10', reason: 'Quảng cáo spam bất động sản' }],
    similarNumbers: [],
    callPattern: {
      frequency: '8 cuộc gọi/giờ',
      duration: 'Trung bình 2:15',
      timeRange: '10:00 - 20:00'
    },
    needMoreInfo: false
  },
  {
    id: 3,
    number: '+84912345678',
    category: 'harassment',
    reports: 8,
    confidence: 65,
    priority: 'high',
    submittedAt: '2024-01-15 12:45:00',
    submittedBy: 'User Report',
    description: 'Gọi quấy rối liên tục, đe dọa khi bị từ chối',
    evidence: [{ type: 'transcript', content: 'Tại sao không nghe máy? Tôi sẽ gọi cho đến khi anh/chị nghe...' }],
    reportedBy: [{ name: 'Hoàng Văn E', phone: '+84945678901', time: '12:40', reason: 'Quấy rối, đe dọa' }],
    similarNumbers: [],
    callPattern: {
      frequency: '25 cuộc gọi/giờ',
      duration: 'Trung bình 0:45',
      timeRange: 'Cả ngày'
    },
    needMoreInfo: true,
    requestedInfo: [
      'Cần thêm bằng chứng ghi âm',
      'Xác nhận thời gian cụ thể các cuộc gọi',
      'Thông tin về mối quan hệ với người gọi'
    ]
  },
  {
    id: 4,
    number: '+84901234567',
    category: 'fraud',
    reports: 10,
    confidence: 85,
    priority: 'high',
    submittedAt: '2024-01-15 14:30:00',
    submittedBy: 'Auto Detection',
    description: 'Giả mạo ngân hàng Vietcombank, yêu cầu cung cấp OTP để xác thực giao dịch',
    evidence: [
      { type: 'audio', url: '/audio/call-recording-1.mp3', duration: '2:34' },
      {
        type: 'transcript',
        content:
          'Xin chào, tôi là nhân viên ngân hàng Vietcombank. Tài khoản của anh/chị đang có giao dịch bất thường, vui lòng cung cấp mã OTP để xác thực...'
      },
      { type: 'screenshot', url: '/placeholder.svg?height=200&width=300' }
    ],
    reportedBy: [
      { name: 'Nguyễn Văn A', phone: '+84987654321', time: '14:25', reason: 'Lừa đảo ngân hàng' },
      { name: 'Trần Thị B', phone: '+84912345678', time: '14:28', reason: 'Giả mạo Vietcombank' },
      { name: 'Lê Văn C', phone: '+84923456789', time: '14:30', reason: 'Yêu cầu OTP' },
      { name: 'Lê Văn D', phone: '+84923456332', time: '14:30', reason: 'Lừa đảo' }
    ],
    similarNumbers: [
      { number: '+84901234568', similarity: 95 },
      { number: '+84901234569', similarity: 92 }
    ],
    callPattern: {
      frequency: '15 cuộc gọi/giờ',
      duration: 'Trung bình 3:45',
      timeRange: '9:00 - 17:00'
    },
    needMoreInfo: false
  }
];

export const commonInfoRequests = [
  'Cần thêm bằng chứng ghi âm cuộc gọi',
  'Xác nhận thời gian cụ thể các cuộc gọi',
  'Thông tin về mối quan hệ với người gọi',
  'Screenshot tin nhắn hoặc email liên quan',
  'Thông tin về thiệt hại tài chính (nếu có)',
  'Xác nhận danh tính người báo cáo',
  'Bằng chứng về tần suất cuộc gọi',
  'Thông tin về nội dung cuộc gọi chi tiết hơn'
];
