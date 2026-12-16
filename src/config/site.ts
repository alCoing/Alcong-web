/** 사이트 공통 값. [대괄호]는 아직 정해지지 않은 자리표시자예요. 공개 전에 채워 주세요. */
export const site = {
  name: '알콩',
  tagline: '둘이서 쓰는 그림일기',
  description:
    '매일 같은 주제를 그리고, 홈 화면 위젯으로 서로의 그림을 만나요. 커플을 위한 손그림 다이어리 앱, 알콩.',
  /** 운영 주체 */
  operator: '[운영 주체명]',
  /** 문의 이메일. 정해지면 문자열로 바꾸면 링크가 열려요 */
  contactEmail: null as string | null,
  contactEmailPlaceholder: '[문의 이메일]',
  /** 개인정보 보호책임자 */
  privacyOfficer: '[이름, 직책]',
  /** 스토어 주소. 앱 등록이 끝나면 채워 주세요 (비어 있으면 "곧 만나요"로 보여요) */
  stores: {
    ios: null as string | null,
    android: null as string | null,
  },
  /** 약관·방침 시행일 */
  effectiveDate: '[시행일]',
} as const;

export const nav = [
  { href: '/', label: '소개' },
  { href: '/support/', label: '고객지원' },
] as const;

export const footerLinks = [
  { href: '/privacy/', label: '개인정보 처리방침' },
  { href: '/terms/', label: '이용약관' },
  { href: '/delete-account/', label: '계정 삭제 안내' },
  { href: '/support/', label: '고객지원' },
] as const;
