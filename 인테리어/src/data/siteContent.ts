export interface NavItem {
  label: string;
  href: string;
}

export interface StyleCardItem {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export interface FeaturedProject {
  id: string;
  badge: string;
  title: string;
  year: string;
  descriptionLines: string[];
  location: string;
  size: string;
  keyword: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  excerpt: string;
  writer: string;
  year: string;
  type: string;
  location: string;
  area: string;
  keyword: string;
  isNotice?: boolean;
  thumbnail: string;
  galleryImages: string[];
}

export interface AboutStep {
  label: string;
  href?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SnsItem {
  label: string;
  href: string;
  icon: string;
}

export const siteContent = {
  meta: {
    title: "오늘의 인테리어 디자인 | 부산 아파트 인테리어",
    description:
      "오늘의 인테리어 디자인 - 부산 아파트 인테리어 전문. 합리적인 비용과 감각적인 디자인으로 시공합니다.",
    brandName: "오늘의 인테리어 디자인",
    logo: "/images/logo.png",
    footerLogo: "/images/f-logo.png",
  },
  navItems: [
    { label: "회사소개", href: "/about" },
    { label: "시공사례", href: "/project" },
    { label: "상담문의", href: "/write" },
  ] as NavItem[],
  hero: {
    badge: "오늘을 완성하는 인테리어",
    headline: "오늘의 인테리어 디자인",
    videoSrc: "/images/ref/main-movie.mp4",
    posterSrc: "/images/ref/m4-bg1.jpg",
  },
  manifesto: {
    left: "당신의 이상을",
    right: "현실로 만들다",
  },
  styleSection: {
    cards: [
      {
        id: "style-1",
        label: "Modern Balance",
        image: "/images/ref/card-item1.png",
        alt: "인테리어 스타일1",
      },
      {
        id: "style-2",
        label: "Warm Comfort",
        image: "/images/ref/card-item2.png",
        alt: "인테리어 스타일2",
      },
      {
        id: "style-3",
        label: "Minimal Mood",
        image: "/images/ref/card-item3.png",
        alt: "인테리어 스타일3",
      },
      {
        id: "style-4",
        label: "Practical Living",
        image: "/images/ref/card-item4.png",
        alt: "인테리어 스타일4",
      },
    ] as StyleCardItem[],
    title: "오늘의 인테리어 디자인",
    descriptionLines: [
      "오늘의 인테리어 디자인은",
      "공간의 용도와 가족 구성원, 생활 니즈를 면밀히 파악하고,",
      "고객의 취향이 세심하게 녹아든 공간을 디자인합니다.",
    ],
  },
  clipStack: {
    images: [
      "/images/ref/m4-bg1.jpg",
      "/images/ref/m4-bg2.jpg",
      "/images/ref/m4-bg4.jpg",
      "/images/ref/m4-bg3.jpg",
      "/images/ref/m4-bg5.jpg",
    ],
  },
  archiveMarquee: {
    title: "수많은 공간을 만들어온 경험과 신뢰",
    description:
      "공간이 완성되기까지의 수많은 경험과 노하우로 완성도의 차이를 만듭니다.",
    plusIcon: "/images/group-plus.png",
    ctaLabel: "All Projects",
    ctaHref: "/project",
    slides: [
      "/images/ref/slide-1.jpg",
      "/images/ref/slide-2.jpg",
      "/images/ref/slide-3.jpg",
      "/images/ref/slide-4.jpg",
      "/images/ref/slide-6.jpg",
      "/images/ref/slide-7.jpg",
      "/images/ref/slide-8.jpg",
      "/images/ref/slide-9.jpg",
      "/images/ref/slide-10.jpg",
      "/images/ref/slide-11.jpg",
      "/images/ref/slide-12.jpg",
      "/images/ref/slide-13.jpg",
    ],
  },
  selectedProjects: {
    title: "살아보는 시간을 생각합니다",
    description:
      "다양한 주거 환경을 이해하며 삶의 방식에 맞는 공간을 완성해왔습니다.",
    moreLabel: "+ 자세히 보기",
    moreHref: "/project",
    items: [
      {
        id: "50",
        badge: "PROJECT 1",
        title: "남천 코오롱 하늘채 골든비치",
        year: "2025",
        descriptionLines: [
          "이번 프로젝트는 톤온톤 컬러와 미니멀한 라인감을 중심으로 완성된 모던 하이엔드 컨셉으로,",
          "모든 공간을 동일한 재질감과 은은한 조명으로 연결해 정돈된 분위기와 넓은 개방감을 극대화했습니다.",
          "수납 디자인은 군더더기 없이 깔끔하게 구성해 실용성과 심미성을 동시에 확보했으며,",
          "전반적으로 호텔 스위트룸같은 고급스러운 주거 감성을 담아냈습니다.",
        ],
        location: "부산광역시 수영구 남천동",
        size: "45py",
        keyword: "Ivory",
        image: "/images/ref/rect-372.jpg",
      },
      {
        id: "49",
        badge: "PROJECT 2",
        title: "쌍용 더 플래티넘",
        year: "2025",
        descriptionLines: [
          "이번 프로젝트는 미니멀리즘을 바탕으로 디자인되어, 단정하면서도 편안한 분위기를 연출하고 있습니다.",
          "불필요한 장식의 요소를 없애고 핵심 요소만을 남겨, 오히려 더 깊이있고 세련된 완성도를 중점으로 디자인하였습니다.",
          "중립톤의 색상과 자연채광이 유려하게 스며들어, 시각적으로 넓고 편안한 감각을 강조하였습니다.",
        ],
        location: "부산광역시 해운대구",
        size: "33py",
        keyword: "Modern",
        image: "/images/ref/rect-376.jpg",
      },
      {
        id: "45",
        badge: "PROJECT 3",
        title: "해운대 힐스테이트 위브",
        year: "2025",
        descriptionLines: [
          "이번 프로젝트는 화이트톤에 어두운 목재를 포인트로 사용하여 깔끔하면서도 톤이 정돈된 주거인테리어입니다.",
          "브라운 계열의 마감재는 자칫 올드한 분위기를 연출할 수 있지만 절제된 마감계획을 통해 정돈된 모습입니다.",
          "불필요한 가벽은 줄이고 선을 정리하여 시각적으로 넓고 편안한 느낌을 더해주었습니다.",
        ],
        location: "부산광역시 해운대구",
        size: "40py",
        keyword: "Dark wood",
        image: "/images/ref/rect-378.jpg",
      },
    ] as FeaturedProject[],
  },
  contactSection: {
    title: "오늘의 인테리어 디자인만의 특별함",
    descriptionLines: [
      "오늘의 인테리어 디자인은 고객님들의 취향을 반영하기 위한",
      "맞춤형 디자인 프로세스로 작업을 진행하고 있습니다.",
    ],
    mobileCtaLabel: "인테리어 문의",
    mobileCtaHref: "/write",
    backgroundImage: "/images/ref/contact-bg.jpg",
    formTitle: "간편하게 상담받아 보세요!",
    serviceOptions: ["주거", "상가"],
  },
  projectsPage: {
    watermarkTitle: "PROJECTS",
    subtitle:
      "수많은 주거 공간의 경험을 쌓아온 오늘의 인테리어 디자인의 결과물입니다.",
    perPage: 15,
    items: [
      {
        id: "54",
        title: "[32py] 안락경동리인",
        excerpt:
          "화이트를 중심으로 우드와 실버 소재를 조화롭게 배치해 따뜻함과 모던함을 동시에 담아낸 공간입니다. 절제된 컬러와 디테일이 어우러져 감각적이면서도 완성도 높은 주거 공간을 구현했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2026.07",
        type: "주거공간",
        location: "부산광역시 동래구 안락동",
        area: "32py",
        keyword: "White / Wood",
        isNotice: true,
        thumbnail: "/images/ref/proj-01.png",
        galleryImages: [
          "/images/ref/detail-54-1.png",
          "/images/ref/detail-54-2.png",
          "/images/ref/detail-54-3.png",
          "/images/ref/detail-54-4.png",
        ],
      },
      {
        id: "53",
        title: "[90py] 해운대두산위브더제니스",
        excerpt:
          "이번 프로젝트는 우드와 화이트를 중심으로 군더더기 없는 미니멀한 호텔 감성을 담아낸 주거 인테리어입니다. 긴 복도와 넓은 거실에는 라인 조명을 적극 활용하여 공간감을 살리고, 높은 천장까지 꽉 채워지는 수납과 정돈된 마감으로 완성했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2026.05",
        type: "주거공간",
        location: "부산광역시 해운대구 우동",
        area: "90py",
        keyword: "Wood / Minimal",
        isNotice: true,
        thumbnail: "/images/ref/proj-02.jpg",
        galleryImages: [
          "/images/ref/proj-02.jpg",
          "/images/ref/m4-bg2.jpg",
          "/images/ref/m4-bg1.jpg",
        ],
      },
      {
        id: "52",
        title: "[33py] 센텀피오레",
        excerpt:
          "이번 프로젝트는 차분한 톤온톤 컬러를 기본으로 오렌지 컬러를 포인트 요소로 활용해 공간에 감각적인 변화를 더한 모던 컨셉의 인테리어입니다. 전체적으로 동일한 마감재를 적용해 공간 간의 통일감을 높이고, 미니멀한 라인으로 정돈했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2026.03",
        type: "주거공간",
        location: "부산광역시 해운대구 재송동",
        area: "33py",
        keyword: "Tone on Tone / Point",
        isNotice: true,
        thumbnail: "/images/ref/proj-03.png",
        galleryImages: [
          "/images/ref/proj-03.png",
          "/images/ref/m4-bg3.jpg",
          "/images/ref/m4-bg4.jpg",
        ],
      },
      {
        id: "50",
        title: "[45py] 남천코오롱하늘채골든비치",
        excerpt:
          "이번 프로젝트는 톤온톤 컬러와 미니멀한 라인감을 중심으로 완성된 모던 하이엔드 컨셉으로, 욕실, 주방, 그리고 드레스룸까지 모든 공간을 동일한 재질감과 은은한 조명으로 연결해 정돈된 분위기와 넓은 개방감을 극대화했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.11",
        type: "주거공간",
        location: "부산광역시 수영구 남천동",
        area: "45py",
        keyword: "Ivory",
        isNotice: true,
        thumbnail: "/images/ref/proj-04.jpg",
        galleryImages: [
          "/images/ref/proj-04.jpg",
          "/images/ref/rect-372.jpg",
          "/images/ref/m4-bg5.jpg",
        ],
      },
      {
        id: "18",
        title: "[54py] 기장현진에버빌",
        excerpt:
          "이번 프로젝트는 ‘연결과 여백, 시선이 머무는 미니멀리즘’이라는 컨셉으로, 화이트와 베이지 톤으로 절제된 색감 안에서 섬세한 조명 설계와 미니멀한 디테일이 조화를 이루며 공간에 깊이를 더했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.06",
        type: "주거공간",
        location: "부산광역시 기장군",
        area: "54py",
        keyword: "White / Beige",
        isNotice: true,
        thumbnail: "/images/ref/proj-05.jpg",
        galleryImages: [
          "/images/ref/proj-05.jpg",
          "/images/ref/slide-1.jpg",
          "/images/ref/slide-2.jpg",
        ],
      },
      {
        id: "20",
        title: "[33py] 롯데캐슬디아망아파트",
        excerpt:
          "이번 프로젝트는 “단순함에서 비롯한 질서”라는 컨셉으로, 마감의 일관성을 통해 실생활에서의 편안함과 질서를 만들어내는데 집중하였습니다. 웜톤의 무채색 베이지 계열을 기반으로 바닥, 벽, 천장, 가구, 조명까지 일관된 톤으로 설계했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.06",
        type: "주거공간",
        location: "부산광역시 연제구",
        area: "33py",
        keyword: "Warm Beige",
        isNotice: true,
        thumbnail: "/images/ref/proj-06.jpg",
        galleryImages: [
          "/images/ref/proj-06.jpg",
          "/images/ref/slide-3.jpg",
          "/images/ref/slide-4.jpg",
        ],
      },
      {
        id: "21",
        title: "[36py] 해운대아이파크",
        excerpt:
          "이번 프로젝트는 ‘감각적으로 정돈된 공간’이라는 컨셉으로, 베이지 톤이 조화롭게 어우러진 미니멀한 공간에 고급스러움을 담아내는데 집중하였습니다. 구조적 간결함을 중심에 두고 은은한 컬러의 조화와 절제된 수납 디자인을 적용했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.06",
        type: "주거공간",
        location: "부산광역시 해운대구 우동",
        area: "36py",
        keyword: "Beige / Minimal",
        isNotice: true,
        thumbnail: "/images/ref/proj-07.jpg",
        galleryImages: [
          "/images/ref/proj-07.jpg",
          "/images/ref/slide-6.jpg",
          "/images/ref/slide-7.jpg",
        ],
      },
      {
        id: "22",
        title: "[36py] 청담자이아파트",
        excerpt:
          "이번 프로젝트는 ‘견고함과 여백 사이’라는 컨셉으로, 공간 전반에 안정감과 절제된 고급스러움을 담아내는 데 집중하였습니다. 간결한 선과 고급스러운 디테일로 완성한 내부는 시각적인 정돈감과 함께 세련된 분위기를 전달합니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.04",
        type: "주거공간",
        location: "서울특별시 강남구 청담동",
        area: "36py",
        keyword: "Modern / Stone",
        isNotice: true,
        thumbnail: "/images/ref/proj-08.jpg",
        galleryImages: [
          "/images/ref/proj-08.jpg",
          "/images/ref/slide-8.jpg",
          "/images/ref/slide-9.jpg",
        ],
      },
      {
        id: "27",
        title: "[29py] 센텀e-편한세상",
        excerpt:
          "이번 프로젝트는 '모던 빈티지'라는 컨셉으로, 세련됨과 빈티지함을 공존시키는데 집중하였습니다. 깔끔한 화이트 컬러의 배경에 네이비 컬러로 포인트를 주어 세련된 공간을 연출하고 우드 가구로 깊이감을 더했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.07",
        type: "주거공간",
        location: "부산광역시 해운대구",
        area: "29py",
        keyword: "Modern Vintage",
        isNotice: true,
        thumbnail: "/images/ref/proj-09.jpg",
        galleryImages: [
          "/images/ref/proj-09.jpg",
          "/images/ref/slide-10.jpg",
          "/images/ref/slide-11.jpg",
        ],
      },
      {
        id: "33",
        title: "[27py] 삼호가든",
        excerpt:
          "이번 프로젝트는 베이지 컬러의 유광 마감재와 화이트 컬러의 타일로 단정하면서 발랄한 인상을 줍니다. 베이지 컬러의 플랫도어는 차분한 인상을 주고, 작은 사이즈의 화이트 타일이 반복적인 선을 만들어 공간의 리듬감을 부여했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.07",
        type: "주거공간",
        location: "서울특별시 서초구 반포동",
        area: "27py",
        keyword: "Beige / Tile",
        isNotice: true,
        thumbnail: "/images/ref/proj-10.jpg",
        galleryImages: [
          "/images/ref/proj-10.jpg",
          "/images/ref/slide-12.jpg",
          "/images/ref/slide-13.jpg",
        ],
      },
      {
        id: "49",
        title: "[33py] 쌍용더플래티넘",
        excerpt:
          "이번 프로젝트는 미니멀리즘을 바탕으로 디자인되어, 단정하면서도 편안한 분위기를 연출하고 있습니다. 불필요한 장식의 요소를 없애고 핵심 요소만을 남겨, 오히려 더 깊이있고 세련된 완성도를 중점으로 디자인하였습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.09",
        type: "주거공간",
        location: "부산광역시 해운대구",
        area: "33py",
        keyword: "Modern",
        thumbnail: "/images/ref/proj-11.jpg",
        galleryImages: [
          "/images/ref/proj-11.jpg",
          "/images/ref/rect-376.jpg",
        ],
      },
      {
        id: "48",
        title: "[56py] 남천코오롱하늘채골든비치",
        excerpt:
          "이번 프로젝트는 모던인테리어가 가진 본질적인 매력을 담아내는 것에 초점을 두어, 넓은 평형대의 장점을 살리면서 정제된 디테일과 균형 잡힌 레이아웃을 통해 고급스러운 분위기를 연출하고자 했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.09",
        type: "주거공간",
        location: "부산광역시 수영구 남천동",
        area: "56py",
        keyword: "Warm Wood",
        thumbnail: "/images/ref/proj-12.jpg",
        galleryImages: [
          "/images/ref/proj-12.jpg",
          "/images/ref/m4-bg2.jpg",
        ],
      },
      {
        id: "47",
        title: "[65py] 남천동원로얄듀크",
        excerpt:
          "이번 프로젝트는 전체 공간을 화이트 컬러로 깔끔하게 마감하고, 다크 우드를 포인트로 사용하여 안정감과 고급스러움을 동시에 강조한 디자인입니다. 세심한 공간 구성과 컬러 밸런스, 조명 계획이 조합되어 실용적이면서도 정제된 공간을 구현했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.09",
        type: "주거공간",
        location: "부산광역시 수영구 남천동",
        area: "65py",
        keyword: "White / Dark Wood",
        thumbnail: "/images/ref/proj-13.jpg",
        galleryImages: [
          "/images/ref/proj-13.jpg",
          "/images/ref/m4-bg4.jpg",
        ],
      },
      {
        id: "46",
        title: "[29py] 연산일동미라주더스타",
        excerpt:
          "이번 프로젝트는 따뜻한 아이보리 톤과 구조적인 변화, 그리고 곳곳에 숨겨진 수납 아이디어로 작은 공간도 아늑하고 감각적인 공간으로 디자인했습니다. 밝고 웜톤의 분위기가 공간을 넓어 보이게 합니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.09",
        type: "주거공간",
        location: "부산광역시 연제구 연산동",
        area: "29py",
        keyword: "Ivory / Storage",
        thumbnail: "/images/ref/proj-14.jpg",
        galleryImages: [
          "/images/ref/proj-14.jpg",
          "/images/ref/slide-4.jpg",
        ],
      },
      {
        id: "45",
        title: "[40py] 해운대 힐스테이트 위브",
        excerpt:
          "이번 프로젝트는 화이트톤에 어두운 목재를 포인트로 사용하여 깔끔하면서도 톤이 정돈된 주거인테리어입니다. 브라운 계열의 마감재는 절제된 마감계획을 통해 정돈된 모습으로 완성하고 불필요한 가벽은 줄여 개방감을 높였습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.09",
        type: "주거공간",
        location: "부산광역시 해운대구",
        area: "40py",
        keyword: "Dark wood",
        thumbnail: "/images/ref/proj-15.jpg",
        galleryImages: [
          "/images/ref/proj-15.jpg",
          "/images/ref/rect-378.jpg",
        ],
      },
      // Page 2 items (10 items -> Total 25)
      {
        id: "44",
        title: "[42py] 마린시티 자이",
        excerpt:
          "바다 조망을 극대화하는 간결한 프레임과 따뜻한 뉴트럴 톤의 마감재로 휴양지 같은 일상을 설계한 주거 프로젝트입니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.08",
        type: "주거공간",
        location: "부산광역시 해운대구 우동",
        area: "42py",
        keyword: "Neutral / View",
        thumbnail: "/images/ref/slide-1.jpg",
        galleryImages: ["/images/ref/slide-1.jpg", "/images/ref/m4-bg1.jpg"],
      },
      {
        id: "43",
        title: "[34py] 광안 쌍용예가 디오션",
        excerpt:
          "부드러운 곡선 디테일과 은은한 간접 조명으로 거실과 주방의 경계를 자연스럽게 연결한 30평대 리모델링 사례입니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.08",
        type: "주거공간",
        location: "부산광역시 수영구 광안동",
        area: "34py",
        keyword: "Soft Minimal",
        thumbnail: "/images/ref/slide-2.jpg",
        galleryImages: ["/images/ref/slide-2.jpg", "/images/ref/m4-bg2.jpg"],
      },
      {
        id: "42",
        title: "[48py] 센텀 파크 1차",
        excerpt:
          "대형 포슬린 타일과 월넛 우드 패널의 대비로 무게감 있는 모던 클래식 주거 공간을 구현했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.07",
        type: "주거공간",
        location: "부산광역시 해운대구 재송동",
        area: "48py",
        keyword: "Porcelain / Walnut",
        thumbnail: "/images/ref/slide-3.jpg",
        galleryImages: ["/images/ref/slide-3.jpg", "/images/ref/m4-bg3.jpg"],
      },
      {
        id: "41",
        title: "[38py] 대연 롯데캐슬 레전드",
        excerpt:
          "가족 구성원의 생활 동선을 최우선으로 재편하고 히든 수납장을 벽면 전체에 통합해 정돈된 일상을 완성했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.06",
        type: "주거공간",
        location: "부산광역시 남구 대연동",
        area: "38py",
        keyword: "Hidden Storage",
        thumbnail: "/images/ref/slide-6.jpg",
        galleryImages: ["/images/ref/slide-6.jpg", "/images/ref/m4-bg4.jpg"],
      },
      {
        id: "40",
        title: "[51py] 용호동 W 아파트",
        excerpt:
          "천장 라인 조명과 대면형 아일랜드 주방을 중심으로 개방감과 호텔식 라운지 무드를 동시에 담아낸 하이엔드 사례입니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.05",
        type: "주거공간",
        location: "부산광역시 남구 용호동",
        area: "51py",
        keyword: "Hotel Lounge",
        thumbnail: "/images/ref/slide-7.jpg",
        galleryImages: ["/images/ref/slide-7.jpg", "/images/ref/m4-bg5.jpg"],
      },
      {
        id: "39",
        title: "[31py] 온천장 래미안 포레스티지",
        excerpt:
          "화이트 도장 마감과 밝은 오크 마루 조합으로 채광이 머무는 따뜻하고 산뜻한 신혼 주거 공간을 완성했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.04",
        type: "주거공간",
        location: "부산광역시 동래구 온천동",
        area: "31py",
        keyword: "Oak / Bright",
        thumbnail: "/images/ref/slide-8.jpg",
        galleryImages: ["/images/ref/slide-8.jpg", "/images/ref/proj-05.jpg"],
      },
      {
        id: "38",
        title: "[44py] 해운대 경동제이드",
        excerpt:
          "석재 질감의 아트월과 간결한 스테인리스 포인트로 절제된 도시적 감각을 살린 40평대 주거 인테리어입니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.03",
        type: "주거공간",
        location: "부산광역시 해운대구 우동",
        area: "44py",
        keyword: "Stone / Steel",
        thumbnail: "/images/ref/slide-9.jpg",
        galleryImages: ["/images/ref/slide-9.jpg", "/images/ref/proj-06.jpg"],
      },
      {
        id: "37",
        title: "[35py] 사직 아시아드 코오롱하늘채",
        excerpt:
          "자녀 학습 공간과 가족 공용 거실의 밸런스를 정교하게 조율한 실용적 모던 주거 프로젝트입니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.02",
        type: "주거공간",
        location: "부산광역시 동래구 사직동",
        area: "35py",
        keyword: "Practical / Modern",
        thumbnail: "/images/ref/slide-10.jpg",
        galleryImages: ["/images/ref/slide-10.jpg", "/images/ref/proj-07.jpg"],
      },
      {
        id: "36",
        title: "[46py] 해운대 엘시티 더샵",
        excerpt:
          "프리미엄 수입 타일과 맞춤형 제작 가구로 파노라마 오션뷰에 어울리는 차분한 톤온톤 공간을 구현했습니다.",
        writer: "오늘의인테리어디자인",
        year: "2025.01",
        type: "주거공간",
        location: "부산광역시 해운대구 중동",
        area: "46py",
        keyword: "High-End / Tone",
        thumbnail: "/images/ref/slide-11.jpg",
        galleryImages: ["/images/ref/slide-11.jpg", "/images/ref/proj-08.jpg"],
      },
      {
        id: "35",
        title: "[28py] 민락 센텀 비스타동원",
        excerpt:
          "컴팩트한 평형에 개방감을 더하기 위해 문선과 몰딩을 최소화하고 웜그레이 팔레트로 통일감을 높였습니다.",
        writer: "오늘의인테리어디자인",
        year: "2024.12",
        type: "주거공간",
        location: "부산광역시 수영구 민락동",
        area: "28py",
        keyword: "Warm Gray",
        thumbnail: "/images/ref/slide-13.jpg",
        galleryImages: ["/images/ref/slide-13.jpg", "/images/ref/proj-10.jpg"],
      },
    ] as ProjectItem[],
  },
  aboutPage: {
    bannerImage: "/images/ref/a-banner.jpg",
    kicker: "ABOUT",
    enTitle: "TODAY INTERIOR DESIGN",
    koTitle: "오늘의 인테리어 디자인",
    descriptionLines: [
      "오늘의 인테리어 디자인은 완공 이후까지 생각합니다.",
      "공간이 실제로 사용되는 시간 속에서 발생하는 불편함까지 살피며",
      "지속적인 A/S와 보수로 완성도를 유지합니다.",
    ],
    steps: [
      { label: "상담", href: "/write" },
      { label: "설계" },
      { label: "시공" },
      { label: "관리" },
    ] as AboutStep[],
    contactBanner: {
      backgroundImage: "/images/ref/contact-1.jpg",
      contactText: "Contact : 1555 - 1383",
      addressText: "부산광역시 해운대구 해운대로 554, 4층",
      markerTitle: "오늘의인테리어디자인",
    },
  },
  writePage: {
    watermarkTitle: "INQUIRY",
    subtitle: "공간에 대해 이야기할 준비가 되셨다면 부담 없이 문의하세요.",
    formHeading: "간편 시공 문의",
    requiredNote: "(* ) 표시는 필수 입력 사항입니다.",
    housingTypes: ["시공 선택", "아파트", "빌라", "오피스텔", "주택", "원룸"],
    regions: [
      "서울특별시",
      "부산광역시",
      "대구광역시",
      "인천광역시",
      "광주광역시",
      "대전광역시",
      "울산광역시",
      "세종특별자치시",
      "경기도",
      "강원특별자치도",
      "충청북도",
      "충청남도",
      "전라북도",
      "전라남도",
      "경상북도",
      "경상남도",
      "제주특별자치도",
    ],
    areas: [
      "평수 선택",
      "~24평",
      "25~29평",
      "30~34평",
      "35~39평",
      "40~50평",
      "50평 이상",
    ],
    budgets: [
      "예산 선택",
      "3천만원대",
      "5천만원대",
      "7천만원대",
      "9천만원대 이상",
    ],
    privacyTitle: "개인정보 수집 및 이용안내",
    privacyParagraphs: [
      '"오늘의인테리어디자인" (이하 \'회사\'는) 회원님의 개인정보를 중요시하며, "정보통신망 이용촉진 및 정보보호"에 관한 법률을 준수하고 있습니다.',
      "회사는 개인정보취급방침을 통하여 회원님께서 제공하시는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다.",
      "회사는 개인정보취급방침을 개정하는 경우 웹사이트 공지사항(또는 개별공지)을 통하여 공지할 것입니다.",
      "1. 개인정보 수집목적 — 회사는 많은 개인정보를 요구 및 수집하지 않으며, 원활한 서비스 제공을 위해서만 필요한 최소한의 개인정보를 수집하고 있습니다.",
      "2. 개인정보 수집항목 — 작성시 필수입력사항으로 정하고 있는 최소한의 개인정보는 성명(실명), 주소, 전화번호, E-mail 등이 있으며 회원 여러분들에게 원활하고 적합한 서비스를 제공하고자 하기 위함입니다.",
      "3. 개인정보의 보유 및 이용기간 — 서비스를 받는 동안 회사에서는 회원의 개인정보를 보유하며, 수집된 개인정보는 보다 나은 서비스 제공을 위하여 이용되어 집니다. 이용기간은 회원이 자신의 정보를 삭제 및 탈퇴를 요청하였을 경우 회사에서는 즉시 필요한 조치를 취합니다.",
    ],
  },
  footer: {
    infoLines: [
      "상호 : ㈜투데이코퍼레이션",
      "대표 : 정병준",
      "주소 : 부산광역시 해운대구 해운대로 554, 4층",
      "연락처 : 1555 - 1383",
    ],
    familyLabel: "관련 사이트",
    familyIcon: "/images/ico_plus_gray.svg",
    familySites: [
      { label: "메디컬 인테리어", href: "http://todayinterior.co.kr/" },
      { label: "오늘의메디컬", href: "http://todaymedical.co.kr/" },
    ] as FooterLink[],
    snsLinks: [
      {
        label: "인스타그램",
        href: "https://www.instagram.com/today___interior/",
        icon: "/images/sns_insta.png",
      },
      {
        label: "네이버블로그",
        href: "https://blog.naver.com/13gybsflrs",
        icon: "/images/sns_blog.png",
      },
      {
        label: "유튜브",
        href: "https://www.youtube.com/@to_dayinterior",
        icon: "/images/sns_youtube.png",
      },
    ] as SnsItem[],
    copyright: "COPYRIGHT 2025. TODAY ㏇. ALL RIGHTS RESERVED.",
  },
};
