export type ProjectCategory = "all" | "residential" | "commercial" | "office";

export interface NavItem {
  num: string;
  en: string;
  ko: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  titleKo: string;
  meta: string;
  projectSlug: string;
  image: string;
  video?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  enTitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  area: string;
  location: string;
  year: string;
  duration: string;
  summary: string;
  concept: string;
  materials: string[];
  highlights: string[];
  aspect: "portrait" | "landscape";
  image: string;
  gallery: string[];
  badge: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  enName: string;
  origin: string;
  description: string;
  image: string;
}

export interface DirectorItem {
  num: string;
  name: string;
  role: string;
  specialty: string;
  credentials: string[];
  note: string;
  image: string;
}

export interface ServiceGroup {
  code: string;
  category: string;
  enTitle: string;
  items: {
    title: string;
    summary: string;
    target?: string;
    points?: string[];
    duration?: string;
  }[];
}

export interface PricingRow {
  spaceType: string;
  grade: string;
  pricePerPy: string;
  includes: string;
}

export interface JournalArticle {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
  body: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const siteContent = {
  brand: {
    ko: "스튜디오 테르온",
    en: "Studio TERON",
    shortMark: "TERON",
    corpName: "주식회사 스튜디오 테르온 (Studio TERON Inc.)",
    ceo: "강도현 대표 디렉터",
    bizNumber: "000-22-00002 (포트폴리오용 가상 번호)",
    license: "실내건축공사업 서울-00-0002호 (가상)",
    address: "서울특별시 성동구 연무장길 000, 3층 스튜디오 테르온 (가상 주소)",
    transit: "2호선 성수역 0번 출구 도보 6분 · 사전 예약 방문 시 건물 내 주차 지원",
    phone: "02-0000-2200",
    email: "project@studioteron.example",
    instagram: "@studio_teron_sample",
    pinterest: "Studio TERON",
    sloganKo: "덜어낸 선 위에, 삶의 온기를 채우다",
    sloganEn: "Architecture of Quiet Materiality",
    subSlogan: "설계부터 직영 시공·사후 관리까지, 공간의 본질을 다루는 디자인 스튜디오",
    disclaimer:
      "본 웹사이트의 상호, 주소, 연락처, 디자이너 및 프로젝트 수치는 포트폴리오 시연을 위해 창작된 가상 브랜드 정보입니다.",
  },

  meta: {
    title: "스튜디오 테르온 | Studio TERON — 하이엔드 건축 인테리어 스튜디오",
    description:
      "덜어낸 선 위에 삶의 온기를 채우다. 하이엔드 주거·상업·오피스 설계, 3D 시각화, 100% 직영 시공 원스톱 스튜디오 테르온.",
  },

  hours: [
    { label: "평일 (월–금)", time: "09:30 – 18:30", note: "100% 사전 예약제 대면/화상 미팅" },
    { label: "토요일", time: "11:00 – 16:00", note: "예약 확정 고객 자재 쇼룸 미팅 전용" },
    { label: "일요일 · 공휴일", time: "휴무", note: "온라인 견적 의뢰 24시간 접수" },
  ],

  navItems: [
    { num: "01", en: "PROJECTS", ko: "포트폴리오", href: "/projects" },
    { num: "02", en: "ABOUT", ko: "스튜디오", href: "/about" },
    { num: "03", en: "PROCESS", ko: "진행방식", href: "/process" },
    { num: "04", en: "JOURNAL", ko: "저널 · FAQ", href: "/journal" },
    { num: "05", en: "INQUIRY", ko: "견적문의", href: "/inquiry" },
  ] as NavItem[],

  heroSlides: [
    {
      id: "hero-01",
      indexLabel: "01 / 03",
      titleKo: "덜어낸 선 위에,\n삶의 온기를 채우다.",
      meta: "Hannam A Residence · 62 PY · Residential · 2026",
      projectSlug: "hannam-a-residence",
      image: "/media/hero/teron-hero-01.png",
      video: "/media/hero/teron-hero-video.mp4",
    },
    {
      id: "hero-02",
      indexLabel: "02 / 03",
      titleKo: "빛과 물성이 머무는\n고요한 브랜드 공간.",
      meta: "Seongsu Stone Gallery · 48 PY · Commercial · 2026",
      projectSlug: "seongsu-stone-gallery",
      image: "/media/hero/teron-hero-02.png",
    },
    {
      id: "hero-03",
      indexLabel: "03 / 03",
      titleKo: "중정의 채광으로\n일상의 비례를 짓다.",
      meta: "Seorae Courtyard House · 78 PY · Residential · 2026",
      projectSlug: "seorae-courtyard-house",
      image: "/media/hero/teron-hero-03.png",
    },
  ] as HeroSlide[],

  manifesto: {
    label: "STUDIO TERON",
    enKicker: "ARCHITECTURE OF QUIET MATERIALITY",
    headline:
      "우리는 유행하는 인테리어를 복제하지 않습니다. 빛의 방향, 천장의 비례, 손끝에 닿는 천연 자재의 질감을 조율해 시간이 지날수록 깊어지는 공간을 완성합니다.",
    metrics: [
      { value: "140+", label: "누적 준공 프로젝트", sub: "주거·상업·오피스 설계 및 직영 시공" },
      { value: "100%", label: "직영 공정 관리율", sub: "하도급 일괄 위임 없는 전담 소장제" },
      { value: "월 4건", label: "신규 착공 상한제", sub: "현장 퀄리티 유지를 위한 월별 제한" },
      { value: "24개월", label: "무상 A/S 보증", sub: "실내건축공사업 기준 체계적 하자 관리" },
    ],
  },

  ethos: [
    {
      num: "01",
      en: "PROPORTION & LIGHT",
      title: "비례와 채광 우선",
      description:
        "가구와 장식을 채우기 전에 동선, 천장고, 자연광이 머무는 각도부터 구조적으로 재설계합니다.",
    },
    {
      num: "02",
      en: "HONEST MATERIALS",
      title: "정직한 물성",
      description:
        "천연 원목, 라임스톤, 미장 페인트, 브러시드 스틸 등 시간이 흐를수록 깊이가 생기는 마감재를 엄선합니다.",
    },
    {
      num: "03",
      en: "DIRECT SITE MANAGEMENT",
      title: "100% 직영 현장 관리",
      description:
        "도면과 현장의 오차를 없애기 위해 설계 담당 디자이너와 전담 현장소장이 착공부터 준공까지 일관되게 관리합니다.",
    },
  ],

  clipStack: {
    kicker: "SPATIAL SEQUENCE",
    title: "빛의 각도에 따라 달라지는 공간의 표정",
    slides: [
      {
        title: "한남동 A 레지던스",
        caption: "62 PY · 라임스톤과 오크 원목의 수평 비례",
        image: "/media/hero/teron-hero-01.png",
      },
      {
        title: "성수동 스톤 갤러리 쇼룸",
        caption: "48 PY · 노출 콘크리트와 브러시드 스틸의 빛 연출",
        image: "/media/hero/teron-hero-02.png",
      },
      {
        title: "서래마을 단독주택",
        caption: "78 PY · 중정 채광을 끌어들인 복층 리노베이션",
        image: "/media/hero/teron-hero-03.png",
      },
      {
        title: "청담동 C 오피스 라운지",
        caption: "55 PY · 집중과 환대를 분리한 임원실·미팅존",
        image: "/media/projects/teron-proj-04.png",
      },
    ],
  },

  projects: [
    {
      slug: "hannam-a-residence",
      title: "한남동 A 레지던스",
      enTitle: "Hannam A Residence",
      category: "residential",
      categoryLabel: "RESIDENTIAL",
      area: "62 PY",
      location: "서울 용산구 한남동",
      year: "2026",
      duration: "설계 4주 · 시공 9주",
      summary: "라임스톤과 오크 원목의 수평 비례로 완성한 하이엔드 주거 리모델링",
      concept:
        "남산 조망을 품은 62평형 구축 아파트의 분절된 벽체를 해체하고, 거실과 대면 주방을 하나의 수평 축으로 통합했습니다. 무몰딩 라임스톤 아트월과 유럽산 와이드 오크 마루 위로 오후 채광이 길게 떨어지도록 천장 단내림과 공조 라인을 정밀하게 숨겼습니다.",
      materials: ["이태리 혼드 라임스톤", "유럽산 화이트 오크 원목", "무몰딩 히든 도어", "3000K 매입 라인 조명"],
      highlights: [
        "거실–주방 일체형 모놀리식 라임스톤 아일랜드 및 히든 팬트리",
        "시스템 에어컨·전열교환기·커튼박스를 통합한 단일 슬릿 천장 설계",
        "남산 자연광을 거실 깊숙이 끌어들이는 저채도 내추럴 팔레트",
      ],
      aspect: "portrait",
      image: "/media/projects/teron-proj-01.png",
      gallery: ["/media/hero/teron-hero-01.png", "/media/projects/teron-proj-01.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
    {
      slug: "seongsu-stone-gallery",
      title: "성수동 스톤 갤러리 쇼룸",
      enTitle: "Seongsu Stone Gallery",
      category: "commercial",
      categoryLabel: "COMMERCIAL",
      area: "48 PY",
      location: "서울 성동구 성수동",
      year: "2026",
      duration: "설계 3주 · 시공 7주",
      summary: "노출 콘크리트와 브러시드 스틸의 빛 연출이 돋보이는 플래그십 쇼룸",
      concept:
        "기존 성수동 공장의 원시적 콘크리트 기둥을 보존한 채, 정밀하게 절곡한 무광 브러시드 스틸 카운터와 트래버틴 매입 전시 선반을 대비시켰습니다. 천창 자연광과 좁은 빔 각도의 박물관 스폿 조명이 오브제의 질감에만 집중되도록 동선을 설계했습니다.",
      materials: ["노출 건축 콘크리트", "헤어라인 브러시드 스틸", "이태리 트래버틴 석재", "마이크로 시멘트 바닥"],
      highlights: [
        "기둥 축을 기준으로 고객 체류 동선과 프라이빗 상담 존 분리",
        "상품 포커스 3000K 트랙 스폿과 천창 자연광의 균형 조도 설계",
        "이음매 없는 모놀리식 스틸 리셉션 및 벽면 매입 니치",
      ],
      aspect: "landscape",
      image: "/media/projects/teron-proj-02.png",
      gallery: ["/media/hero/teron-hero-02.png", "/media/projects/teron-proj-02.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
    {
      slug: "seorae-courtyard-house",
      title: "서래마을 단독주택",
      enTitle: "Seorae Courtyard House",
      category: "residential",
      categoryLabel: "RESIDENTIAL",
      area: "78 PY",
      location: "서울 서초구 반포동 서래마을",
      year: "2026",
      duration: "설계 5주 · 시공 14주",
      summary: "중정 채광을 끌어들인 복층 단독주택 전면 리노베이션",
      concept:
        "20년 된 구축 단독주택의 단열·방수·창호 성능을 건축적으로 전면 보강하고, 1층과 2층을 관통하는 실내 중정과 수직 채광창을 신설했습니다. 벽면에 닿는 나뭇잎 그림자와 플로팅 오크 계단이 계절의 변화를 고요하게 담아냅니다.",
      materials: ["천연 미네랄 라임 플라스터", "솔리드 오크 플로팅 계단", "고기밀 블랙 시스템 창호", "저철분 강화유리 난간"],
      highlights: [
        "외부 정원과 실내 중정을 수직 통창으로 연결한 채광 아트리움",
        "구조 보강을 통한 무지주 플로팅 오크 계단실 및 2층 브릿지",
        "복합 단열·고기밀 로이 복층 창호로 건축적 쾌적성 확보",
      ],
      aspect: "portrait",
      image: "/media/projects/teron-proj-03.png",
      gallery: ["/media/hero/teron-hero-03.png", "/media/projects/teron-proj-03.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
    {
      slug: "cheongdam-c-office-lounge",
      title: "청담동 C 오피스 라운지",
      enTitle: "Cheongdam C Office Lounge",
      category: "office",
      categoryLabel: "OFFICE",
      area: "55 PY",
      location: "서울 강남구 청담동",
      year: "2026",
      duration: "설계 3주 · 시공 6주",
      summary: "집중과 환대를 분리한 부티크 사옥 임원실·미팅 라운지",
      concept:
        "클라이언트를 맞이하는 호스피탈리티 라운지와 고도의 집중이 필요한 임원 회의실을 스모크드 글라스 방음 파티션으로 명료하게 구분했습니다. 딥 월넛 수직 루버 리셉션 월과 트래버틴 라운지 테이블이 브랜드의 신뢰감을 차분하게 전달합니다.",
      materials: ["딥 월넛 수직 루버", "스모크드 강화유리 파티션", "트래버틴 리셉션 데스크", "매립형 OA 배선 시스템"],
      highlights: [
        "화상회의 음향 간섭을 차단하는 이중 유리 방음 미팅룸",
        "전선 노출을 0%로 억제한 바닥·테이블 통합 매립 OA 배선",
        "오후 채광과 3000K 간접등이 조화를 이루는 라운지 리셉션",
      ],
      aspect: "landscape",
      image: "/media/projects/teron-proj-04.png",
      gallery: ["/media/projects/teron-proj-04.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
    {
      slug: "jamsil-riverview-penthouse",
      title: "잠실 리버뷰 펜트하우스",
      enTitle: "Jamsil Riverview Penthouse",
      category: "residential",
      categoryLabel: "RESIDENTIAL",
      area: "52 PY",
      location: "서울 송파구 잠실동",
      year: "2025",
      duration: "설계 3주 · 시공 8주",
      summary: "히든 도어와 바닥 간접 조명으로 한강 뷰를 극대화한 미니멀 주거",
      concept:
        "현관에서 거실로 진입하는 긴 복도의 문선과 걸레받이를 모두 없애고, 시선이 자연스럽게 창밖 한강 파노라마로 빨려 들어가도록 프레이밍했습니다. 발끝을 비추는 낮은 3000K 간접 조명이 밤 시간대 갤러리 같은 깊이를 만들어 줍니다.",
      materials: ["무몰딩 매트 도장 벽체", "플러시 히든 도어", "라이트 오크 원목 마루", "걸레받이 매입 3000K LED"],
      highlights: [
        "석고보드 2P + 코너비드 정밀 목공으로 완성한 무크랙 무몰딩 복도",
        "손잡이 디테일까지 최소화한 플러시 히든 도어 시스템",
        "야간 한강 야경과 눈부심 없이 어우러지는 하부 간접조명 시나리오",
      ],
      aspect: "portrait",
      image: "/media/projects/teron-proj-05.png",
      gallery: ["/media/projects/teron-proj-05.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
    {
      slug: "hannam-private-tea-lounge",
      title: "한남동 프라이빗 티 라운지",
      enTitle: "Hannam Private Tea Lounge",
      category: "commercial",
      categoryLabel: "COMMERCIAL",
      area: "32 PY",
      location: "서울 용산구 한남동",
      year: "2025",
      duration: "설계 3주 · 시공 5주",
      summary: "천연 미장 벽면과 저채도 우드가 빚어내는 고요한 예약제 다실",
      concept:
        "도심의 소음을 차단하고 차 한 잔의 온도에 집중할 수 있도록 32평 공간의 조도를 과감하게 낮췄습니다. 수작업 라임 플라스터 벽면과 4m 통스모크드 오크 티 바 카운터, 시간대별 디밍(Dimming) 조명으로 고요한 환대의 공간을 완성했습니다.",
      materials: ["수작업 라임 플라스터", "스모크드 오크 통원목 바", "흡음 천장 마감", "디밍 제어 라인 팬던트"],
      highlights: [
        "급배수·인덕션 설비를 완벽히 내장한 4m 일체형 우드 티 바",
        "낮과 밤의 분위기에 맞춰 조도를 조절하는 씬(Scene) 디밍 제어",
        "대화 울림을 억제하는 흡음 마감과 프라이빗 좌석 비례",
      ],
      aspect: "landscape",
      image: "/media/projects/teron-proj-06.png",
      gallery: ["/media/projects/teron-proj-06.png"],
      badge: "CONCEPT / PORTFOLIO",
    },
  ] as ProjectItem[],

  archiveMarquee: {
    kicker: "CURATED ARCHIVE",
    title: "공간의 본질을 기록한 테르온 아카이브",
    description: "주거·상업·오피스를 아우르는 설계와 직영 시공의 디테일을 확인해 보세요.",
    ctaLabel: "ALL WORKS",
    ctaHref: "/projects",
    slides: [
      { image: "/media/projects/teron-proj-01.png", title: "한남동 A 레지던스", slug: "hannam-a-residence" },
      { image: "/media/projects/teron-proj-02.png", title: "성수동 스톤 갤러리 쇼룸", slug: "seongsu-stone-gallery" },
      { image: "/media/projects/teron-proj-03.png", title: "서래마을 단독주택", slug: "seorae-courtyard-house" },
      { image: "/media/projects/teron-proj-04.png", title: "청담동 C 오피스 라운지", slug: "cheongdam-c-office-lounge" },
      { image: "/media/projects/teron-proj-05.png", title: "잠실 리버뷰 펜트하우스", slug: "jamsil-riverview-penthouse" },
      { image: "/media/projects/teron-proj-06.png", title: "한남동 프라이빗 티 라운지", slug: "hannam-private-tea-lounge" },
    ],
  },

  processSteps: [
    {
      step: "01",
      title: "초기 상담 및 예산 진단",
      duration: "1주",
      summary: "공간 유형·입주일·예산 범위 확인 및 1차 가능성 검토",
      deliverables: "초기 예산 가이드 · 일정 시뮬레이션",
    },
    {
      step: "02",
      title: "현장 실측 및 설계 계약",
      duration: "1주",
      summary: "레이저 정밀 실측 및 설비·배관·단열 현황 점검",
      deliverables: "현황 실측 도면 · 기초 설비 진단서",
    },
    {
      step: "03",
      title: "평면 레이아웃 & 3D 시각화",
      duration: "2–3주",
      summary: "2D 평면 대안 2종 및 포토리얼 3D 렌더링 시안 확정",
      deliverables: "2D 레이아웃 대안 · 3D 시안 이미지",
    },
    {
      step: "04",
      title: "실시설계 · 자재 픽스 · 본계약",
      duration: "1–2주",
      summary: "성수 쇼룸 자재 보드 확정, 공정별 상세 견적서 및 계약",
      deliverables: "실시설계 도면 · 자재 스펙 시트 · 공정표",
    },
    {
      step: "05",
      title: "전담 소장 직영 시공",
      duration: "5–10주",
      summary: "주간 공정 리포트(사진+진행률) 발송 및 변곡점 현장 미팅",
      deliverables: "매주 금요일 리포트 · 직영 공정 관리",
    },
    {
      step: "06",
      title: "준공 검수 및 24개월 A/S",
      duration: "준공 후",
      summary: "체크리스트 합동 검수, 준공 도면 및 하자보증서 전달",
      deliverables: "24개월 무상 A/S 보증서 · 사후관리 채널",
    },
  ] as ProcessStep[],

  materials: [
    {
      id: "mat-01",
      name: "유럽산 천연 오크 원목",
      enName: "European White Oak",
      origin: "Europe · Matte Raw Finish",
      description: "인공 광택을 배제한 브러시드 무광 마감으로, 발끝에 닿는 온기와 자연스러운 결을 살립니다.",
      image: "/media/materials/teron-mat-01.png",
    },
    {
      id: "mat-02",
      name: "천연 라임 플라스터",
      enName: "Mineral Lime Plaster",
      origin: "Hand-Troweled Mineral",
      description: "수작업 흙손 결이 오후 자연광을 부드럽게 받아내며, 시간이 흐를수록 깊은 미감을 더합니다.",
      image: "/media/materials/teron-mat-02.png",
    },
    {
      id: "mat-03",
      name: "이태리 대형 라임스톤",
      enName: "Italian Honed Limestone",
      origin: "Italy · Large Format Slab",
      description: "절제된 그레이지 톤과 미세한 천연 광물 결로 대형 벽면과 아일랜드에 묵직한 수평 비례를 부여합니다.",
      image: "/media/materials/teron-mat-03.png",
    },
    {
      id: "mat-04",
      name: "무광 브러시드 스틸",
      enName: "Brushed Stainless Steel",
      origin: "Fine Hairline Satin",
      description: "섬세한 헤어라인 가공으로 차가움을 덜어내고, 석재·원목과 선명한 건축적 대비를 완성합니다.",
      image: "/media/materials/teron-mat-04.png",
    },
  ] as MaterialItem[],

  showroom: {
    kicker: "SEONGSU MATERIAL SHOWROOM",
    title: "화면이 아닌 손끝으로 확인하는 마감의 차이",
    description:
      "유럽산 천연 오크, 천연 라임 플라스터, 이태리 대형 포슬린 타일, 무광 스테인리스까지 — 성수동 스튜디오 테르온 쇼룸에서 실제 샘플을 조합하며 공간을 설계합니다.",
    image: "/media/studio/teron-showroom-01.png",
  },

  directors: [
    {
      num: "01",
      name: "강도현",
      role: "대표 / 크리에이티브 디렉터 (공간 설계 총괄)",
      specialty: "하이엔드 주거 리모델링, 단독주택 인테리어, 건축적 공간 브랜딩",
      credentials: [
        "홍익대학교 건축대학 실내건축학 전공",
        "전) 밀라노·서울 기반 공간 디자인 스튜디오 시니어 디자이너 (가상)",
        "대한민국 공간디자인 어워드 주거 부문 우수상 (가상)",
      ],
      note: "좋은 공간은 사진 한 장의 화려함보다 매일 아침 문을 열고 들어설 때 느껴지는 고요한 안정감으로 증명됩니다.",
      image: "/media/studio/teron-team-01.png",
    },
    {
      num: "02",
      name: "윤채원",
      role: "공동대표 / 테크니컬 디렉터 (시공 · 디테일 총괄)",
      specialty: "실시설계 도면, 조명·공조 설비 통합, 제작 가구 디테일 및 공정 관리",
      credentials: [
        "한양대학교 건축공학 전공 / 실내건축기사",
        "14년 경력 하이엔드 주거·플래그십 스토어 시공 PM (가상)",
      ],
      note: "도면 위 1mm의 선이 현장 마감의 완성도를 결정합니다. 보이지 않는 설비와 단열부터 마감 라인까지 타협하지 않습니다.",
      image: "/media/studio/teron-team-02.png",
    },
  ] as DirectorItem[],

  services: [
    {
      code: "01",
      category: "주거 공간 리모델링",
      enTitle: "RESIDENTIAL",
      items: [
        {
          title: "하이엔드 아파트 풀 리모델링 (40평대~80평대)",
          summary:
            "기존 아파트의 획일적인 평면 구성을 해체하고, 가족의 라이프스타일에 맞춘 동선·수납·조명·공조를 전면 재설계합니다.",
          target: "15년 이상 구축 대형 평형 또는 신축 아파트 마감·구조 업그레이드 고객",
          points: [
            "문선과 걸레받이를 최소화한 히든 도어·무몰딩 마감",
            "거실·주방 일체형 대면 아일랜드 및 히든 팬트리 수납 설계",
            "시스템 에어컨·전열교환기·라인 조명 간섭 없는 천장 단내림 통합 설계",
          ],
          duration: "설계 3~4주 + 시공 7~10주",
        },
        {
          title: "단독주택 · 타운하우스 리노베이션",
          summary:
            "단열·방수·창호 등 건축적 성능 보강과 함께 외부 정원·중정의 자연광을 내부로 끌어들이는 입체적 리모델링입니다.",
          points: ["계단실 구조 보강", "고기밀 시스템 창호 교체", "층별 조도 시나리오 설계"],
          duration: "설계 4~6주 + 시공 10~16주",
        },
        {
          title: "신축 프리미엄 부분 스타일링 · 제작 가구",
          summary:
            "철거를 최소화하면서 바닥·벽면 톤 통일, 맞춤형 제작 가구, 커스텀 조명만으로 공간의 격을 높입니다.",
          duration: "설계 2주 + 시공 3~4주",
        },
      ],
    },
    {
      code: "02",
      category: "상업 공간 브랜딩",
      enTitle: "COMMERCIAL",
      items: [
        {
          title: "플래그십 스토어 · 브랜드 쇼룸",
          summary:
            "브랜드의 정체성을 공간의 동선, 집기 비례, 조도 연출로 번역해 고객이 머물고 기억하는 오프라인 경험을 설계합니다.",
          points: ["상품 포커스 스폿 조명", "시그니처 파사드(외관)", "자연 확산 포토 스폿 동선 설계"],
          duration: "설계 3~4주 + 시공 5~8주",
        },
        {
          title: "카페 · 레스토랑 · F&B 스페이스",
          summary:
            "주방 동선 효율·급배수·덕트 설비 같은 실무 엔지니어링과 머물고 싶은 좌석 레이아웃을 동시에 구현합니다.",
          points: ["바(Bar) 카운터 제작 디테일", "흡음 천장 처리", "시간대별 디밍(Dimming) 조명 제어"],
          duration: "설계 3주 + 시공 5~7주",
        },
        {
          title: "프리미엄 클리닉 · 에스테틱 · 웰니스 공간",
          summary:
            "의료·뷰티 공간에 필수적인 프라이버시 동선 분리, 위생적 마감재, 심리적 안정감을 주는 간접 조명을 설계합니다.",
          points: ["대기·상담·관리실 방음 격벽", "내오염성 친환경 마감재 적용"],
        },
      ],
    },
    {
      code: "03",
      category: "오피스 & 워크스페이스",
      enTitle: "OFFICE",
      items: [
        {
          title: "기업 사옥 · 부티크 오피스",
          summary:
            "업무 몰입 구역과 협업 라운지, 임원실·회의실의 음향과 동선을 명확히 구분해 조직 문화를 담는 업무 공간을 설계합니다.",
          points: ["화상회의 방음 부스", "매립형 OA 배선", "브랜드 아이덴티티 리셉션 월"],
        },
        {
          title: "크리에이티브 스튜디오 · 프라이빗 라운지",
          summary:
            "촬영·미팅·전시 등 다목적 활용이 가능한 가변형 파티션과 모듈 가구 기반 공간을 설계합니다.",
        },
      ],
    },
  ] as ServiceGroup[],

  pricingNotice:
    "제시된 공사 기간과 평당 기준 금액은 현장 상태(철거 범위, 설비 노후도, 수입 자재 선택 여부)에 따라 변동될 수 있습니다. 스튜디오 테르온은 설계 계약 전 투명한 예상 견적 범위를 사전 안내하며, 준공 후 24개월 무상 A/S(소비자 과실 및 소모품 제외)를 보증합니다.",

  pricingRows: [
    {
      spaceType: "주거 (아파트)",
      grade: "스탠다드 미니멀",
      pricePerPy: "320 ~ 380만원",
      includes: "전체 철거, 기본 단열/목공, 국산 프리미엄 마루·필름·타일, 조명·욕실 2개소",
    },
    {
      spaceType: "주거 (아파트)",
      grade: "하이엔드 커스텀",
      pricePerPy: "420 ~ 550+만원",
      includes: "무몰딩·히든도어, 원목 마루, 이태리 대형 타일, 미장 도장, 제작 주방·가구",
    },
    {
      spaceType: "주거 (단독주택)",
      grade: "건축 리노베이션",
      pricePerPy: "480 ~ 650+만원",
      includes: "구조·계단실 보강, 고기밀 창호, 내외부 단열·방수, 전체 인테리어",
    },
    {
      spaceType: "상업 (쇼룸/카페)",
      grade: "브랜드 스페이스",
      pricePerPy: "350 ~ 500+만원",
      includes: "파사드 디자인, 브랜드 집기 제작, 급배수·덕트 설비, 특화 조명 설계",
    },
    {
      spaceType: "오피스",
      grade: "부티크 오피스",
      pricePerPy: "280 ~ 400만원",
      includes: "유리 파티션·방음 회의실, OA 배선, 리셉션 월, 라운지 제작 가구",
    },
    {
      spaceType: "단독 설계",
      grade: "디자인·실시도면",
      pricePerPy: "25 ~ 40만원",
      includes: "현장 실측, 평면/입면/천장도, 3D 렌더링, 자재 스펙 시트",
    },
  ] as PricingRow[],

  journals: [
    {
      id: "molding-free-check",
      tag: "디자인 디테일",
      date: "2026.10.12",
      title: "무몰딩·히든 도어, 무조건 예쁘기만 할까? 시공 전 체크할 3가지",
      summary: "미니멀 마감은 벽면 평활도와 습도 변화 대응이 핵심입니다.",
      body: "몰딩을 없앤 깔끔한 벽면은 공간이 넓어 보이는 효과가 크지만, 기존 벽체의 수직·수평 오차를 잡는 목공 밑작업이 정교하지 않으면 오히려 크랙이나 틈이 도드라집니다. 석고보드 2P 시공, 코너비드 보강, 도장/필름 마감 선택 기준을 사전에 검토해야 오래 유지됩니다.",
    },
    {
      id: "insulation-priority",
      tag: "시공 엔지니어링",
      date: "2026.09.28",
      title: "40평대 구축 아파트, 단열과 창호에 예산을 먼저 써야 하는 이유",
      summary: "눈에 보이지 않는 기초 공정이 준공 후 주거 만족도의 70%를 결정합니다.",
      body: "고급 원목 마루와 조명을 시공하더라도 결로와 외풍이 잡히지 않으면 공간의 쾌적함이 크게 떨어집니다. 확장부 바닥 난방 배관 점검, 열반사+아이소핑크 복합 단열, 로이 복층 유리 창호 계획을 초기 예산의 1순위로 배정하는 것이 합리적입니다.",
    },
    {
      id: "lighting-color-temp",
      tag: "조명 설계",
      date: "2026.09.14",
      title: "집의 분위기를 바꾸는 색온도(2700K vs 3000K)와 간접조명 공식",
      summary: "주광색 형광등 하나 대신 다층 레이어 조명으로 공간의 깊이를 만듭니다.",
      body: "거실 전체를 균일하게 밝히기보다 벽면을 훑는 월워셔(Wall-washer), 식탁 위 포인트 펜던트, 발끝을 비추는 낮은 간접등을 3000K 전구색 기준으로 조합하면 밤 시간대 공간의 밀도가 완전히 달라집니다.",
    },
    {
      id: "q4-booking-notice",
      tag: "스튜디오 소식",
      date: "2026.10.01",
      title: "2026년 4분기 신규 착공 프로젝트 예약 안내 (월 4건 상한제)",
      summary: "현장 퀄리티 유지를 위해 매월 신규 착공은 최대 4개 현장으로 제한합니다.",
      body: "스튜디오 테르온은 전담 현장소장 직영 관리 원칙에 따라 월별 착공 건수를 제한하고 있습니다. 입주 희망일 기준 최소 2~3개월 전에 초기 상담을 접수해 주시면 설계와 자재 수급 일정을 여유롭게 맞출 수 있습니다.",
    },
  ] as JournalArticle[],

  faqs: [
    {
      id: "faq-1",
      q: "최소 시공 평수나 최소 예산 기준이 있나요?",
      a: "주거 공간 기준 30평대 이상 전체 리모델링(또는 상업 공간 20평 이상)을 중심으로 진행하며, 설계·시공 품질 기준상 최소 예산 가이드를 초기 상담 시 투명하게 안내해 드립니다.",
    },
    {
      id: "faq-2",
      q: "방문 상담이나 초기 견적 확인에 비용이 드나요?",
      a: "온라인 견적 접수 및 1차 스튜디오 미팅(대면/화상)은 무료입니다. 현장 정밀 실측과 2D/3D 디자인 도면 작업이 시작되는 시점부터 설계 계약이 진행됩니다.",
    },
    {
      id: "faq-3",
      q: "공사 기간 중 현장을 자주 방문하지 못해도 진행 상황을 알 수 있나요?",
      a: "네. 매주 금요일 공정 사진, 완료 내역, 다음 주 예정 공정이 담긴 주간 현장 리포트를 전달해 드리며, 목공·타일·조명 등 핵심 변곡점에만 현장 미팅을 함께 진행합니다.",
    },
    {
      id: "faq-4",
      q: "도면만 의뢰(설계 단독 계약)하는 것도 가능한가요?",
      a: "상업 공간 및 단독주택의 경우 실시설계 및 3D 디자인 단독 계약도 협의 가능합니다. 다만 일반 아파트 리모델링은 마감 완성도 보장을 위해 설계·시공 일괄 진행을 권장합니다.",
    },
    {
      id: "faq-5",
      q: "수입 자재(이태리 타일, 해외 수전 등)를 쓰면 기간이 얼마나 더 걸리나요?",
      a: "국내 재고 보유 품목은 일반 공정 내 수급 가능하지만, 해외 오더 메이드 자재는 선적 기간이 4~8주 소요되므로 설계 확정 단계에서 일정을 미리 확보합니다.",
    },
    {
      id: "faq-6",
      q: "공사 중 추가 비용이 발생하는 경우는 언제인가요?",
      a: "계약 도면 확정 후 고객 요청으로 공정·자재를 변경하거나, 철거 후 확인된 숨은 누수·구조 보강이 필요한 경우에만 사전 서면 합의 후 진행합니다. 임의 추가 청구는 하지 않습니다.",
    },
    {
      id: "faq-7",
      q: "지방 현장(수도권 외)도 시공 가능한가요?",
      a: "서울·경기·인천 수도권을 기본 권역으로 하며, 50평 이상 주거 또는 브랜드 플래그십 프로젝트는 별도 협의를 통해 전국 진행이 가능합니다.",
    },
    {
      id: "faq-8",
      q: "준공 후 하자 보수(A/S)는 어떻게 접수하나요?",
      a: "준공 시 발급되는 보증서 및 전용 채널로 사진과 내용을 접수하시면 영업일 기준 48시간 이내 담당 매니저가 방문 일정을 안내합니다.",
    },
  ] as FaqItem[],

  contactBanner: {
    kicker: "START A PROJECT",
    title: "새로운 공간의 시작,\n도면이 아직 없어도 괜찮습니다.",
    description:
      "공간 유형과 입주 희망 일정만 알려주시면, 담당 디렉터가 검토 후 1차 무료 스튜디오 미팅을 안내해 드립니다.",
    ctaLabel: "프로젝트 견적 의뢰하기",
    ctaHref: "/inquiry",
    bgImage: "/media/studio/teron-contact-bg.png",
  },

  inquiryOptions: {
    spaceTypes: [
      { id: "아파트", label: "아파트", sub: "주거 리모델링 · 부분 스타일링" },
      { id: "단독주택·빌라", label: "단독주택·빌라", sub: "건축 리노베이션 · 중정 설계" },
      { id: "상업·쇼룸·카페", label: "상업·쇼룸·카페", sub: "플래그십 · F&B · 웰니스" },
      { id: "오피스", label: "오피스", sub: "부티크 사옥 · 스튜디오 · 라운지" },
    ],
    buildingAges: ["신축(5년 미만)", "구축(5~15년)", "노후(15년 이상)", "신규 공실"],
    budgets: ["5천만~1억", "1억~1.5억", "1.5억~2.5억", "2.5억 이상", "상담 후 결정"],
    scopes: ["전체 리모델링", "창호 교체", "시스템에어컨", "제작 주방", "외관 파사드"],
  },

  privacy: {
    title: "[필수] 개인정보 수집·이용 동의",
    summary:
      "스튜디오 테르온은 인테리어 설계·시공 상담 및 예상 견적 안내를 위해 최소한의 개인정보를 수집·이용합니다.",
    items: [
      { label: "수집 항목", value: "성함(담당자명), 연락처, 이메일(선택), 현장 지역 및 면적 정보" },
      { label: "이용 목적", value: "인테리어 설계·시공 상담, 예상 견적 안내 및 미팅 일정 조율" },
      { label: "보유 기간", value: "상담 종료일로부터 1년 (계약 체결 시 관련 법령에 따라 보존)" },
    ],
  },
};
