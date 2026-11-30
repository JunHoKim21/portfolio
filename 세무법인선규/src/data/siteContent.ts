export interface MegaMenuColumn {
  heading: string;
  items: { label: string; desc: string; href: string; tabIndex?: number }[];
}

export interface NavItem {
  label: string;
  href: string;
  megaSummary?: {
    kicker: string;
    title: string;
    desc: string;
    ctaLabel: string;
    ctaHref: string;
    bannerTitle: string;
    bannerDesc: string;
    columns: MegaMenuColumn[];
  };
}

export interface DiagnosticTab {
  id: string;
  label: string;
  clientTypeValue: string;
  defaultServices: string[];
  badge: string;
  headline: string;
  checkpoints: string[];
  ctaLabel: string;
}

export interface MetricItem {
  value: string;
  label: string;
  sub: string;
}

export interface SolutionTrack {
  code: string;
  target: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  clientTypeValue: string;
  defaultServices: string[];
}

export interface ServiceTabItem {
  id: string;
  tabLabel: string;
  category: "세무서비스" | "업종특화";
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
  image: string;
  serviceChip: string;
}

export interface StandardItem {
  num: string;
  en: string;
  title: string;
  description: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  area: string;
  specialty: string;
  image: string;
  careers: string[];
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  body: string;
  image: string;
}

export interface TaxCalendarItem {
  day: string;
  title: string;
  target: string;
}

export interface PricingRow {
  category: string;
  revenue: string;
  fee: string;
  includes: string;
  clientTypeValue: string;
  defaultService: string;
}

export interface WealthPricingRow {
  task: string;
  fee: string;
  note: string;
  defaultService: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const SITE_CONTENT = {
  brand: {
    nameKr: "세무법인 선규",
    nameEn: "SEONGYU TAX",
    nameEnFull: "SEONGYU Tax Partners",
    sloganKr: "원칙 위의 절세,\n기업의 내일을 설계하는 세무 파트너.",
    sloganEn: "Clarity in Tax, Strategy for Growth",
    subSlogan:
      "단순한 세금 신고를 넘어 분기별 가결산, 누락 공제 발굴, 세무 리스크 사전 방어까지 전문 세무사 3인이 직접 책임집니다.",
    ceo: "서준호 대표세무사",
    bizNo: "000-33-00003",
    address: "서울특별시 서초구 서초중앙로 000, 선규빌딩 7층",
    transit: "2·3호선 교대역 0번 출구 도보 3분 · 건물 내 무료 2시간 주차 지원",
    phone: "02-0000-3300",
    fax: "02-0000-3301",
    email: "advisory@seongyutax.example",
    hoursWeekday: "평일 09:00 – 18:00 (점심 12:00 – 13:00)",
    hoursPeak: "신고 집중기간(1·3·5·7월) 09:00 – 20:00 연장 대응",
    hoursWeekend: "토·일·공휴일 휴무 (온라인 상담 24시간 접수)",
    utilityTicker: "이달의 주요 세무 일정 · 매월 10일 원천세 신고납부 / 25일 부가가치세 예정·확정신고",
  },

  navItems: [
    { label: "법인소개", href: "/firm" },
    {
      label: "세무서비스",
      href: "/services/bookkeeping",
      megaSummary: {
        kicker: "TAX ADVISORY SERVICES",
        title: "파트너 세무사 직접 검수 세무서비스",
        desc: "월별 기장부터 정기 신고, 재산제세, 경정청구, 세무조사 대응까지 전 과정을 1:1 전담합니다.",
        ctaLabel: "맞춤 절세 상담 신청",
        ctaHref: "/consult",
        bannerTitle: "법인 전환 · 경정청구 체크리스트",
        bannerDesc: "최근 5년 누락 세액공제 및 성실신고 대응 여부를 무료 1차 진단해 드립니다.",
        columns: [
          {
            heading: "정기 기장 · 신고",
            items: [
              { label: "법인 · 개인 세무기장", desc: "월별 장부관리·분기 가결산·4대보험", href: "/services/bookkeeping" },
              { label: "법인세 · 종합소득세 신고", desc: "세무조정 및 조세특례 감면 검토", href: "/services/tax-filing" },
            ],
          },
          {
            heading: "재산제세 · 환급",
            items: [
              { label: "상속 · 증여 · 양도세", desc: "매도 전 시뮬레이션·사전 증여 플랜", href: "/services/wealth-tax" },
              { label: "경정청구 · 세액공제 환급", desc: "5년 과납 세금 및 사후관리 검증", href: "/services/tax-refund" },
            ],
          },
          {
            heading: "리스크 방어",
            items: [
              { label: "세무조사 대응 · 조세불복", desc: "조사 입회·소명서·과세전적부심사", href: "/services/tax-audit" },
              { label: "투명 수임료 기준표", desc: "매출 구간별 기장·신고 보수 기준", href: "/pricing" },
            ],
          },
        ],
      },
    },
    {
      label: "업종별 특화",
      href: "/industries/startup",
      megaSummary: {
        kicker: "INDUSTRY SPECIALIZATION",
        title: "업종·성장 단계별 전담 매칭",
        desc: "업종마다 다른 증빙 구조와 세액공제 요건을 실무 경험이 풍부한 전담 세무사가 설계합니다.",
        ctaLabel: "업종별 진단 요청",
        ctaHref: "/consult",
        bannerTitle: "성장 단계별 세무 로드맵",
        bannerDesc: "초기 스타트업 R&D 공제부터 병·의원 성실신고, 커머스 매출 대사까지 맞춤 지원합니다.",
        columns: [
          {
            heading: "혁신 · 커머스",
            items: [
              { label: "스타트업 · IT · 벤처", desc: "R&D·통합고용세액공제·투자재무", href: "/industries/startup" },
              { label: "온라인 커머스 · 플랫폼", desc: "오픈마켓 총매출 대사·부가세 정산", href: "/industries/ecommerce" },
            ],
          },
          {
            heading: "전문직 · 전통산업",
            items: [
              { label: "병·의원 · 전문직", desc: "면세·과세 안분·성실신고확인 대응", href: "/industries/medical" },
              { label: "건설 · 제조 · 도소매", desc: "기성고·원가율·외주 인건비 관리", href: "/industries/manufacturing" },
            ],
          },
          {
            heading: "인사이트 · FAQ",
            items: [
              { label: "세법 브리핑 · 칼럼", desc: "개정 세법 및 실무 절세 사례", href: "/insights" },
              { label: "자주 묻는 질문 (FAQ)", desc: "세무사 변경·기장료 핵심 Q&A", href: "/insights#faq" },
            ],
          },
        ],
      },
    },
    { label: "세무인사이트", href: "/insights" },
    { label: "수임료·상담", href: "/pricing" },
  ] as NavItem[],

  hero: {
    kicker: "SEONGYU TAX PARTNERS · CORPORATE & WEALTH ADVISORY",
    bgImage: "/media/tax-hero-01.png",
    primaryCta: "맞춤 절세 상담 신청",
    secondaryCta: "수임료 기준 보기",
    diagnosticTitle: "30초 빠른 상담 유형 선택",
    diagnosticSubtitle: "해당하는 유형을 선택하시면 핵심 점검 항목을 안내하고 상담 폼과 바로 연결합니다.",
    diagnosticTabs: [
      {
        id: "corp",
        label: "법인·스타트업",
        clientTypeValue: "법인사업자",
        defaultServices: ["월 세무기장", "법인세·종소세 신고"],
        badge: "CORPORATE & STARTUP",
        headline: "분기별 가결산과 R&D·고용 세액공제로 법인세 구조를 최적화합니다.",
        checkpoints: [
          "기업부설연구소·통합고용세액공제 사후관리 및 추징 리스크 사전 점검",
          "대표이사 가지급금·가수금 정비 및 급여·배당 적정 비율 시뮬레이션",
          "투자 유치 및 정책자금 대응용 월간 재무 리포트 제공",
        ],
        ctaLabel: "법인 전담 세무사 연결",
      },
      {
        id: "biz",
        label: "개인사업자·커머스",
        clientTypeValue: "개인사업자",
        defaultServices: ["월 세무기장", "세무대리인 변경"],
        badge: "COMMERCE & PROPRIETOR",
        headline: "플랫폼 매출 누락 방지부터 성실신고·법인전환 시점까지 선제 진단합니다.",
        checkpoints: [
          "스마트스토어·쿠팡·PG사 총 판매금액 기준 부가세 정확 대사",
          "성실신고확인 대상 진입 전 손익분기점 기반 법인전환 시뮬레이션",
          "최근 5년 누락 공제·감면 경정청구 무료 1차 검토",
        ],
        ctaLabel: "사업자 전담 세무사 연결",
      },
      {
        id: "wealth",
        label: "상속·증여·양도",
        clientTypeValue: "개인(상속·증여·양도)",
        defaultServices: ["상속·증여·양도"],
        badge: "WEALTH & ESTATE TAX",
        headline: "매도 계약 전 양도세 시뮬레이션과 10년 단위 사전 증여 플랜을 설계합니다.",
        checkpoints: [
          "1세대 1주택 비과세·일시적 2주택·부담부증여 합산 세액 정밀 비교",
          "상속 개시 후 6개월 내 자산 평가 및 추정상속재산 자금출처 소명",
          "1회 심층 자문 리포트 제공 (신고 대리 위임 시 자문료 전액 차감)",
        ],
        ctaLabel: "재산제세 전담 세무사 연결",
      },
    ] as DiagnosticTab[],
  },

  metrics: [
    { value: "680+", label: "전담 관리 고객사", sub: "법인·스타트업·전문직·개인사업자 정기 기장" },
    { value: "1,200+건", label: "경정청구·절세 검토", sub: "누락 세액공제 및 감면 항목 정밀 재검토 누적" },
    { value: "15년+", label: "세무조사·불복 대응", sub: "국세청 조사 실무 및 과세전적부심사 경험 축적" },
    { value: "100%", label: "파트너 직접 검수율", sub: "법인세·종소세·상속증여세 전담 세무사 이중 검수" },
  ] as MetricItem[],

  solutionTracks: [
    {
      code: "TRACK 01",
      target: "개인사업자 · 온라인 커머스",
      title: "누락 없는 매출 대사와 합리적 법인전환",
      summary: "부가세·종소세 정기 관리, 성실신고확인 사전 대비, 세 부담 절감형 법인전환 시점을 정밀 진단합니다.",
      points: ["플랫폼·PG 수수료 차감 전 총매출 검증", "성실신고 진입 전 경비·소득 분산 전략", "기장 vs 신고대행 유불리 투명 안내"],
      image: "/media/tax-insight-04.png",
      clientTypeValue: "개인사업자",
      defaultServices: ["월 세무기장"],
    },
    {
      code: "TRACK 02",
      target: "법인 · 스타트업 · 병의원",
      title: "분기 가결산과 세액공제 극대화",
      summary: "월간 손익 리포트, 통합고용·R&D 세액공제 사후관리, 가지급금 정비와 세무조사 사전 방어를 제공합니다.",
      points: ["분기별 예상 법인세·부가세 사전 브리핑", "R&D·고용증대 세액공제 및 추징 리스크 검토", "병·의원 면세·과세 안분 및 장비 감가상각"],
      image: "/media/tax-office-01.png",
      clientTypeValue: "법인사업자",
      defaultServices: ["월 세무기장", "법인세·종소세 신고"],
    },
    {
      code: "TRACK 03",
      target: "자산가 · 부동산 · 가업승계",
      title: "사전 시뮬레이션 기반 재산제세 설계",
      summary: "10년 합산 과세 기준 단계적 증여 플랜, 다주택 양도 순서 시뮬레이션, 상속세 재원 및 소명을 지원합니다.",
      points: ["계약 체결 전 양도세·부담부증여 비교 분석", "감정평가 활용 및 사전증여 합산 검증", "자금출처 조사 및 상속세 신고 원스톱 대응"],
      image: "/media/tax-insight-03.png",
      clientTypeValue: "개인(상속·증여·양도)",
      defaultServices: ["상속·증여·양도"],
    },
  ] as SolutionTrack[],

  services: {
    kicker: "SERVICES & INDUSTRIES",
    title: "핵심 세무서비스 및 업종별 특화 솔루션",
    subtitle: "단순 기장을 넘어 업종별 세무 리스크를 사전에 진단하고 합법적 절세 구조를 설계합니다.",
    items: [
      {
        id: "bookkeeping",
        tabLabel: "법인·개인 세무기장",
        category: "세무서비스",
        title: "법인 · 개인 세무기장",
        summary:
          "매출·매입 증빙 수집과 4대보험·원천세·부가세 신고를 넘어 매월 경영 손익 리포트와 분기별 가결산을 제공해 연말 세금 폭탄을 사전에 방지합니다.",
        bullets: [
          "홈택스 전자세금계산서·법인카드·현금영수증 자동 대사 및 누락 경비 안내",
          "급여대장 작성, 원천세 신고, 입·퇴사자 4대보험 취득·상실, 연말정산 지원",
          "매출 추이에 따른 분기별 예상 부가세·법인세·종소세 사전 브리핑",
          "중소기업 특별세액감면·통합고용세액공제 적용 요건 상시 관리",
        ],
        tags: ["월별 장부관리", "분기 가결산", "급여·4대보험", "상시 공제체크"],
        image: "/media/tax-insight-01.png",
        serviceChip: "월 세무기장",
      },
      {
        id: "tax-filing",
        tabLabel: "법인세·종소세 신고",
        category: "세무서비스",
        title: "법인세 · 종합소득세 정기 신고",
        summary:
          "재무제표 정밀 분석, 가지급금·가수금 리스크 점검, 조세특례제한법상 적용 가능한 모든 감면을 교차 검토해 정확하고 안전한 정기 신고를 수행합니다.",
        bullets: [
          "재무제표·거래처원장·증빙 기초 자료 수집 및 리스크 1차 스캔",
          "세무조정 및 업종별 세액공제·감면 항목 교차 검토",
          "예상 납부세액 보고 및 합법적 절세 대안 사전 협의",
          "파트너 세무사 최종 이중 검수 후 전자신고 및 납부서 전달",
        ],
        tags: ["법인세 세무조정", "종합소득세", "가지급금 점검", "파트너 이중검수"],
        image: "/media/tax-office-01.png",
        serviceChip: "법인세·종소세 신고",
      },
      {
        id: "wealth-tax",
        tabLabel: "상속·증여·양도세",
        category: "세무서비스",
        title: "상속 · 증여 · 양도소득세 재산제세",
        summary:
          "매도 계약 전 양도세 시뮬레이션, 10년 단위 사전 증여 플랜, 상속 개시 후 6개월 내 자산 평가 및 자금출처 소명까지 재산제세 전 과정을 전담합니다.",
        bullets: [
          "1세대 1주택 비과세·일시적 2주택·조정지역 중과 여부 매도 전 시뮬레이션",
          "10년 합산 과세 고려 단계적 증여 스케줄 및 부담부증여 유불리 비교",
          "저가양수도 적정가액 평가 및 가족법인 구조 설계",
          "금융·부동산 감정평가 활용 및 추정상속재산 자금출처 소명 자료 정비",
        ],
        tags: ["양도세 시뮬레이션", "부담부증여 비교", "상속세 신고", "자금출처 소명"],
        image: "/media/tax-insight-03.png",
        serviceChip: "상속·증여·양도",
      },
      {
        id: "tax-refund",
        tabLabel: "경정청구·환급",
        category: "세무서비스",
        title: "경정청구 · 누락 세액공제 환급",
        summary:
          "최근 5년 이내 신고한 법인세·종합소득세에서 놓친 세액공제와 감면을 정밀 재검토하되, 향후 사후관리 추징 리스크까지 검증한 안전한 항목만 청구합니다.",
        bullets: [
          "통합고용(고용증대)·창업중소기업 감면·연구인력개발비·사회보험료 공제 정밀 재검토",
          "단순 자동화 산출 배제 — 고용 유지 의무 등 사후관리 추징 리스크 사전 검증",
          "홈택스 자료 기반 1차 무료 진단 후 예상 환급액 리포트 제공",
          "착수금 0원, 실제 환급 확정 시 약정 수수료만 발생",
        ],
        tags: ["5년 과납 환급", "사후관리 검증", "1차 무료 진단", "착수금 0원"],
        image: "/media/tax-office-02.png",
        serviceChip: "경정청구(환급)",
      },
      {
        id: "tax-audit",
        tabLabel: "세무조사·조세불복",
        category: "세무서비스",
        title: "세무조사 대응 · 조세불복",
        summary:
          "정기·비정기 법인 세무조사, 개인 통합조사, 자금출처 조사 통지 수령 직후부터 사전 모의 점검·조사 입회·소명서 작성·조세심판청구까지 원스톱 방어합니다.",
        bullets: [
          "조사 통지 수령 즉시 취약 항목 사전 모의 점검 및 대응 시나리오 수립",
          "국세청 조사 경력 파트너 세무사 직접 입회 및 소명서·증빙 작성",
          "과세전적부심사, 이의신청, 조세심판청구 단계별 불복 대리",
          "조사 종결 이후 재발 방지용 내부 증빙·회계 프로세스 정비",
        ],
        tags: ["세무조사 입회", "자금출처 소명", "과세전적부심사", "조세심판청구"],
        image: "/media/tax-audit-01.png",
        serviceChip: "세무조사 대응",
      },
      {
        id: "ind-startup",
        tabLabel: "스타트업·IT·벤처",
        category: "업종특화",
        title: "스타트업 · IT · 벤처 특화 자문",
        summary:
          "초기 창업 감면부터 기업부설연구소 R&D 세액공제, 스톡옵션 과세특례, 정부지원금 회계처리 및 투자 유치용 재무제표 정비를 전담 지원합니다.",
        bullets: [
          "기업부설연구소·연구개발전담부서 설립 및 R&D 세액공제 관리",
          "벤처기업 스톡옵션 비과세·과세이연 특례 실무 적용",
          "정부지원사업비(R&D·바우처) 구분 경리 및 회계처리",
          "시리즈 투자 유치 실사(DD) 대응용 월간 재무제표 정비",
        ],
        tags: ["R&D 세액공제", "스톡옵션 특례", "정부지원금 회계", "투자유치 재무"],
        image: "/media/tax-insight-02.png",
        serviceChip: "월 세무기장",
      },
      {
        id: "ind-ecommerce",
        tabLabel: "온라인 커머스",
        category: "업종특화",
        title: "온라인 커머스 · 플랫폼 특화 자문",
        summary:
          "스마트스토어·쿠팡·오픈마켓 및 PG사별 정산 데이터를 총 판매금액 기준으로 정확히 대사해 매출 누락 가산세와 매입세액 공제 누락을 동시에 막습니다.",
        bullets: [
          "플랫폼별 판매자센터 매출 내역과 정산 입금액 차이 정밀 대사",
          "플랫폼 수수료·광고비 세금계산서 매입세액 공제 누락 방지",
          "해외 직구·구매대행 영세율 및 수수료 매출 과세표준 정비",
          "재고자산 변동 및 반품·취소 매출 정산 체계화",
        ],
        tags: ["오픈마켓 대사", "총매출 신고", "구매대행 부가세", "수수료 매입공제"],
        image: "/media/tax-insight-04.png",
        serviceChip: "월 세무기장",
      },
      {
        id: "ind-medical",
        tabLabel: "병·의원·전문직",
        category: "업종특화",
        title: "병·의원 · 전문직 특화 자문",
        summary:
          "개원 초기 자금 조달·인테리어 경비 처리부터 면세·과세 겸영 안분 계산, 고가 의료장비 감가상각 전략, 성실신고확인까지 전담 관리합니다.",
        bullets: [
          "보험(면세)·비급여(과세) 겸영 병·의원 공통매입세액 안분 계산",
          "고가 의료장비 리스·할부 취득 및 감가상각 절세 전략 수립",
          "성실신고확인 대상 사업자 사전 리스크 점검 및 적격증빙 관리",
          "공동개원 손익 배분 및 MSO·네트워크 구조 세무 검토",
        ],
        tags: ["면세·과세 안분", "의료장비 상각", "성실신고확인", "개원 세무"],
        image: "/media/tax-medical-01.png",
        serviceChip: "월 세무기장",
      },
      {
        id: "ind-manufacturing",
        tabLabel: "건설·제조·도소매",
        category: "업종특화",
        title: "건설 · 제조 · 도소매 특화 자문",
        summary:
          "기성고 매출 인식, 일용직·외주 인건비 적격증빙 관리, 재고자산 평가 및 원가율 이상 징후 모니터링으로 업종 고유 세무 리스크를 통제합니다.",
        bullets: [
          "건설업 작업진행률·기성고 기준 매출 및 원가 인식 관리",
          "일용근로소득지급명세서 및 외주 용역 적격증빙 상시 점검",
          "제조·도소매 재고자산 실사·평가 및 원가율 이상 징후 모니터링",
          "건설업 실질자본금(기업진단) 대비 연말 재무비율 사전 관리",
        ],
        tags: ["기성고 매출", "외주·일용직 증빙", "재고·원가율", "실질자본금 관리"],
        image: "/media/tax-industry-01.png",
        serviceChip: "월 세무기장",
      },
    ] as ServiceTabItem[],
  },

  standards: {
    kicker: "SEONGYU 3 STANDARDS",
    title: "세무법인 선규 3대 자문 원칙",
    officeImages: [
      { src: "/media/tax-lobby-01.png", caption: "서초 본점 리셉션 로비 · 교대역 0번 출구 도보 3분" },
      { src: "/media/tax-office-01.png", caption: "임원 회의실 · 법인 결산 및 세무조사 대응 브리핑" },
      { src: "/media/tax-office-02.png", caption: "프라이빗 상담실 · 상속·증여·자산승계 1:1 심층 자문" },
    ],
    items: [
      {
        num: "01",
        en: "Partner-Led Review",
        title: "대표 세무사 직접 검토",
        description:
          "직원에게만 맡기는 일괄 기장이 아니라, 모든 법인 결산과 재산세제 신고서를 파트너 세무사가 직접 교차 검증합니다.",
      },
      {
        num: "02",
        en: "Proactive Tax Modeling",
        title: "선제적 절세 시뮬레이션",
        description:
          "신고 마감 직전에 세액을 통보하지 않고, 분기별 가결산과 예상 세액 시뮬레이션으로 합법적 절세 여지를 사전에 확보합니다.",
      },
      {
        num: "03",
        en: "Stage-Matched Advisory",
        title: "업종·성장 단계별 전담 매칭",
        description:
          "초기 스타트업(R&D·고용 세액공제), 병·의원 및 커머스, 자산가의 상속·증여까지 분야별 전담 세무사가 책임 대응합니다.",
      },
    ] as StandardItem[],
  },

  partners: {
    kicker: "PARTNER TAX ADVISORS",
    title: "분야별 전문 파트너 세무사가 직접 검토하고 자문합니다",
    subtitle: "각 영역의 실무 경험이 검증된 파트너 세무사 3인이 의뢰인의 사건과 장부를 직접 총괄합니다.",
    items: [
      {
        id: "seo-junho",
        name: "서준호",
        role: "대표세무사",
        area: "법인 컨설팅 · 세무조사 대응 총괄",
        specialty: "법인세 절세 전략, 세무조사 입회 및 조세불복, 가업승계 및 주식 이동 설계",
        image: "/media/tax-partner-01.png",
        careers: [
          "고려대학교 경영학과 졸업 / 세무사 자격 취득",
          "전) 서울지방국세청 조사국 근무 경력",
          "전) 대형 회계법인 조세본부 시니어 매니저",
          "현) 한국세무사회 조세제도연구위원",
        ],
      },
      {
        id: "kim-yujin",
        name: "김유진",
        role: "파트너세무사",
        area: "스타트업 · 커머스 · 병의원 기장 총괄",
        specialty: "스타트업 벤처인증·R&D 세액공제, 온라인 커머스 부가세 정산, 병·의원 개원 세무",
        image: "/media/tax-partner-02.png",
        careers: [
          "성균관대학교 경제학과 졸업 / 세무사 자격 취득",
          "창업진흥원·초기 스타트업 전담 세무 멘토",
          "연 200개 이상 법인·개인사업자 기장 및 경정청구 자문",
          "온라인 커머스·병의원 성실신고확인 실무 전담",
        ],
      },
      {
        id: "park-taesung",
        name: "박태성",
        role: "파트너세무사",
        area: "상속 · 증여 · 양도소득세 재산제세 총괄",
        specialty: "부동산 양도소득세 절세 시뮬레이션, 사전 증여 플랜, 상속세 신고 및 자금출처 소명",
        image: "/media/tax-partner-03.png",
        careers: [
          "연세대학교 법학과 졸업 / 세무사 자격 취득",
          "전) 주요 시중은행 WM센터 자산관리 세무자문위원",
          "부동산·금융자산 복합 상속·증여 컨설팅 다수 수행",
          "양도소득세 사전 시뮬레이션 및 부담부증여 전담",
        ],
      },
    ] as PartnerItem[],
  },

  insights: {
    kicker: "TAX INSIGHTS & CALENDAR",
    title: "최신 세법 브리핑 & 이달의 세무 일정",
    articles: [
      {
        id: "article-01",
        category: "법인세무",
        date: "2026-10-18",
        title: "[법인절세] 가지급금이 쌓인 법인, 연말 결산 전 반드시 정리해야 하는 이유",
        summary: "인정이자 익금산입, 지급이자 손금불산입, 신용평가 하락까지 복합 리스크를 점검하세요.",
        body: "대표이사 개인 자금과 법인 계좌가 혼용되어 발생하는 가지급금은 매년 4.6% 인정이자가 부과될 뿐 아니라 법인의 대출 이자 비용 인정까지 제한합니다. 급여·상여 조정, 배당 정책, 자기주식 취득 등 합법적 상환 시나리오를 결산 2개월 전부터 설계해야 안전합니다.",
        image: "/media/tax-insight-01.png",
      },
      {
        id: "article-02",
        category: "스타트업·벤처",
        date: "2026-10-04",
        title: "[스타트업] 통합고용세액공제, 신청보다 중요한 '사후관리' 체크리스트",
        summary: "상시근로자 수가 다음 해에 줄어들면 공제받은 세액이 추징될 수 있습니다.",
        body: "청년·정규직 채용 시 큰 폭의 세액공제 혜택을 받을 수 있지만, 공제 연도 이후 2년간 상시근로자 수 유지 요건을 충족하지 못하면 공제액에 이자상당액까지 가산 추징됩니다. 채용·퇴사 계획을 세무대리인과 사전 공유해 공제 적용 시점을 조율하는 것이 핵심입니다.",
        image: "/media/tax-insight-02.png",
      },
      {
        id: "article-03",
        category: "상속·증여",
        date: "2026-09-21",
        title: "[재산세제] 자녀에게 부동산 증여 시 '부담부증여'가 항상 유리할까?",
        summary: "증여세는 줄어들지만 증여자에게 양도소득세가 발생할 수 있어 합산 세액 비교가 필수입니다.",
        body: "전세보증금이나 담보대출을 함께 넘기는 부담부증여는 수증자의 증여세 과세표준을 낮추는 장점이 있으나, 채무 인수액만큼은 유상 양도로 간주되어 증여자에게 양도소득세가 과세됩니다. 다주택 중과 여부와 취득가액을 반영한 정밀 시뮬레이션 후 결정해야 합니다.",
        image: "/media/tax-insight-03.png",
      },
      {
        id: "article-04",
        category: "온라인 커머스",
        date: "2026-09-07",
        title: "[커머스] 오픈마켓·PG사 매출 정산, 부가가치세 신고 때 가장 많이 누락되는 3가지",
        summary: "정산 입금액이 아닌 '총 판매금액(수수료 차감 전)' 기준으로 매출을 신고해야 합니다.",
        body: "플랫폼에서 수수료를 차감하고 통장에 입금된 금액만 매출로 잡으면 과소신고 가산세 대상이 됩니다. 플랫폼 판매자센터의 부가세 신고용 매출 내역과 수수료 세금계산서를 정확히 대조해 매입세액 공제까지 빠짐없이 챙겨야 합니다.",
        image: "/media/tax-insight-04.png",
      },
    ] as InsightArticle[],
    calendarTitle: "이달의 주요 세무 일정",
    calendarItems: [
      { day: "매월 10일", title: "원천징수이행상황신고 · 납부", target: "급여·사업·기타소득 원천징수 법인 및 개인" },
      { day: "매월 10일", title: "전자세금계산서 발급 마감", target: "직전 월 공급분 익월 10일까지 발급 필수" },
      { day: "1·4·7·10월 25일", title: "부가가치세 예정·확정신고", target: "법인 분기별 / 개인 1·7월 확정신고" },
      { day: "3월 말 / 5월 말", title: "법인세(3월) · 종합소득세(5월)", target: "12월 결산법인 및 개인사업자 정기 신고" },
    ] as TaxCalendarItem[],
  },

  pricing: {
    kicker: "TRANSPARENT FEE GUIDE",
    title: "투명 수임료 기준표",
    note: "부가가치세 별도 기준이며, 거래량·직원 수·특수 업종(겸영·수출입·건설 등)에 따라 최종 견적이 확정됩니다.",
    bookkeepingRows: [
      {
        category: "개인사업자",
        revenue: "1억 미만 (초기)",
        fee: "100,000원 ~",
        includes: "장부기장, 부가세·원천세·4대보험",
        clientTypeValue: "개인사업자",
        defaultService: "월 세무기장",
      },
      {
        category: "개인사업자",
        revenue: "1억 ~ 5억",
        fee: "130,000 ~ 180,000원",
        includes: "분기 예상 세액 브리핑 포함",
        clientTypeValue: "개인사업자",
        defaultService: "월 세무기장",
      },
      {
        category: "개인사업자",
        revenue: "5억 이상 / 성실신고",
        fee: "220,000원 ~",
        includes: "성실신고 사전 진단·법인전환 검토",
        clientTypeValue: "개인사업자",
        defaultService: "월 세무기장",
      },
      {
        category: "법인사업자",
        revenue: "3억 미만 (스타트업)",
        fee: "180,000 ~ 220,000원",
        includes: "월간 손익리포트, R&D·고용공제 검토",
        clientTypeValue: "법인사업자",
        defaultService: "월 세무기장",
      },
      {
        category: "법인사업자",
        revenue: "3억 ~ 10억",
        fee: "250,000 ~ 350,000원",
        includes: "반기 가결산, 가지급금 리스크 관리",
        clientTypeValue: "법인사업자",
        defaultService: "월 세무기장",
      },
      {
        category: "법인사업자",
        revenue: "10억 ~ 30억",
        fee: "400,000 ~ 600,000원",
        includes: "파트너 전담 자문, 정기 결산 미팅",
        clientTypeValue: "법인사업자",
        defaultService: "월 세무기장",
      },
    ] as PricingRow[],
    wealthRows: [
      { task: "재산세제 심층 자문 (1회)", fee: "200,000 ~ 300,000원", note: "신고 대리 위임 시 전액 차감", defaultService: "상속·증여·양도" },
      { task: "양도소득세 · 증여세 신고", fee: "300,000원 ~ (자산가액별 차등)", note: "1건 기준, 특수관계자 평가 별도", defaultService: "상속·증여·양도" },
      { task: "상속세 신고 대리", fee: "3,000,000원 ~ (상속재산 규모별)", note: "자금출처 검토 및 조사 대응 옵션", defaultService: "상속·증여·양도" },
      { task: "경정청구 (세금 환급)", fee: "착수금 0원 / 환급 성공 시 약정 비율", note: "사전 무료 진단 및 리스크 검토 포함", defaultService: "경정청구(환급)" },
    ] as WealthPricingRow[],
  },

  faqs: [
    {
      q: "지금 다른 세무사무소에 기장을 맡기고 있는데, 연도 중간에도 변경할 수 있나요?",
      a: "네, 가능합니다. 부가가치세 신고 직후(2월·8월)나 분기 말에 이관하시는 것이 가장 깔끔하며, 기존 세무대리인으로부터 자료를 인수하는 절차는 저희가 실무적으로 안내·대행해 드립니다.",
    },
    {
      q: "매출이 아직 크지 않은 초기 개인사업자도 월 기장을 꼭 해야 하나요?",
      a: "매출 규모가 작고 거래가 단순한 경우에는 반기·연간 신고 대행만으로도 충분할 수 있습니다. 초기 상담 시 고객님께 불필요한 월 기장료가 나가지 않도록 기장 vs 신고대행 유불리를 솔직하게 진단해 드립니다.",
    },
    {
      q: "세무 기장을 맡기면 급여 대장과 4대보험 신고도 함께 처리해 주나요?",
      a: "네. 기본 월 기장 계약에 매월 급여 원천세 신고, 입·퇴사자 4대보험 취득·상실 신고가 포함되어 있습니다. (상시 근로자 수에 따라 별도 협의 가능)",
    },
    {
      q: "경정청구(환급) 검토만 먼저 받아보고 진행 여부를 결정해도 되나요?",
      a: "가능합니다. 홈택스 자료 기반 1차 무료 진단 후 예상 환급액과 사후관리 리스크를 보고드리며, 실제 환급이 확정된 경우에만 약정 수수료가 발생합니다.",
    },
    {
      q: "법인 전환은 연 매출이 얼마일 때 고민하는 것이 좋나요?",
      a: "업종별 성실신고확인 기준 매출에 근접하거나, 개인 종합소득세 한계세율이 35~38% 구간에 진입하고 자금 재투자 계획이 있을 때 법인 전환 실익이 커집니다. 시뮬레이션으로 손익분기점을 계산해 드립니다.",
    },
    {
      q: "상속·증여 상담은 1회 유료 상담으로만 받을 수도 있나요?",
      a: "네. 사전 플랜 수립이나 부동산 매도 전 양도세 시뮬레이션만 원하시는 경우 1회 심층 자문(시뮬레이션 리포트 포함)으로 이용 가능하며, 추후 신고 대리 계약 시 자문료는 전액 차감해 드립니다.",
    },
    {
      q: "비대면(화상·전화·메신저)으로도 전국 어디서나 기장 관리가 가능한가요?",
      a: "네. 클라우드 증빙 공유 시스템과 정기 화상 브리핑을 통해 수도권 외 지방 고객사도 동일하게 전담 관리하고 있습니다.",
    },
    {
      q: "상담 시 어떤 서류를 미리 준비하면 정확한 안내를 받을 수 있나요?",
      a: "사업자등록증, 직전 연도 재무제표(또는 종합소득세 신고서), 최근 부가세 신고서 사본이 있으면 가장 정확하며, 서류가 없으셔도 기본 매출·업종 정보만으로 1차 상담이 가능합니다.",
    },
  ] as FaqItem[],

  consultForm: {
    kicker: "FREE TAX DIAGNOSTIC & CONSULTATION",
    title: "맞춤 세무 상담 · 무료 절세진단 신청",
    subtitle: "지금 내고 있는 세금과 기장료, 적정한지 파트너 세무사가 직접 점검해 드립니다.",
    clientTypes: ["법인사업자", "개인사업자", "예비 창업자", "개인(상속·증여·양도)"],
    serviceOptions: [
      "월 세무기장",
      "세무대리인 변경",
      "법인세·종소세 신고",
      "상속·증여·양도",
      "경정청구(환급)",
      "세무조사 대응",
    ],
    industries: [
      "IT·스타트업",
      "온라인 커머스",
      "병·의원·전문직",
      "제조·도소매",
      "건설·부동산",
      "음식·서비스업",
      "기타",
    ],
    revenues: ["매출 발생 전", "1억 미만", "1~5억", "5~10억", "10~30억", "30억 이상"],
    employees: ["대표 1인", "2~5인", "6~20인", "21인 이상"],
    methods: ["전화 상담", "화상 미팅(Zoom)", "본점 방문 상담"],
    privacyItems:
      "수집 항목: 성함, 회사명(선택), 연락처, 이메일(선택), 사업자 유형 및 매출 구간 등 상담 입력 정보",
    privacyPurpose: "이용 목적: 맞춤형 세무 상담, 예상 수임료 안내, 담당 세무사 배정 및 회신",
    privacyRetention:
      "보유 기간: 상담 완료일로부터 1년 (수임 계약 체결 시 세무사법 및 관계 법령에 따라 보존)",
    completeBadge: "상담 접수 완료 · 전담 세무사 배정 중",
    completeDesc:
      "세무 상담 신청이 정상 접수되었습니다. 입력하신 업종과 상담 유형에 맞는 전담 파트너 세무사가 검토 후 영업시간 기준 3시간 이내에 연락드리겠습니다.",
  },

  legal: {
    disclaimer:
      "세무 자문 면책 고지: 본 웹사이트에 게시된 세법 정보와 절세 사례는 일반적인 이해를 돕기 위한 참고 자료이며, 개별 납세자의 사실관계와 최신 개정 세법에 따라 실제 적용 결과가 달라질 수 있습니다. 구체적인 의사결정은 반드시 담당 세무사와의 개별 상담을 거치시기 바랍니다.",
    virtualNotice:
      "포트폴리오 가상 브랜드 고지: 본 사이트의 상호(세무법인 선규), 대표자 및 세무사 성명, 사업자등록번호, 주소, 연락처, 실적 수치 및 수임료 기준표는 포트폴리오 웹사이트 제작을 위해 창작된 가상 정보입니다.",
  },
};
