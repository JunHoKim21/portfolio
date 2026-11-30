export interface ClinicProgramDetail {
  id: string;
  name: string;
  summary: string;
  target: string;
  process?: string[];
  point: string;
}

export interface ClinicCategory {
  id: string;
  num: string;
  eng: string;
  title: string;
  shortDesc: string;
  image: string;
  reservationTag: string;
  programs: ClinicProgramDetail[];
}

export interface ConcernTag {
  id: string;
  tag: string;
  programTitle: string;
  clinicId: string;
  reservationTag: string;
  summary: string;
  duration: string;
  downtime: string;
  image: string;
}

export interface SpaceItem {
  floor: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
}

export interface DeviceItem {
  id: string;
  code: string;
  name: string;
  category: string;
  desc: string;
  image: string;
}

export interface DoctorProfile {
  id: string;
  num: string;
  name: string;
  title: string;
  specialty: string;
  careers: string[];
  message: string;
  schedule: string;
  offDayIndex: number; // 0=Sun, 3=Wed, 4=Thu
  offDayLabel: string;
  image: string;
}

export interface JournalItem {
  id: string;
  category: string;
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

export interface NonBenefitItem {
  category: string;
  name: string;
  unit: string;
  priceRange: string;
  note: string;
}

export const VERNOA_CONTENT = {
  meta: {
    title: "베르노아 피부과의원 | VERNOA Dermatology — 과하지 않은 진단, 오래 머무는 피부의 균형",
    description:
      "피부과 전문의 2인의 1:1 정밀 진단, 1인 프라이빗 룸 12실, 정품·정량 투명 공개. 리프팅·색소·스킨부스터·여드름 흉터 특화 하이엔드 피부과.",
  },
  brand: {
    nameKr: "베르노아 피부과의원",
    nameEn: "VERNOA",
    fullEn: "VERNOA Dermatology",
    sloganKr: "과하지 않은 진단,\n오래 머무는 피부의 균형.",
    sloganEn: "Quiet Precision, Lasting Skin Balance",
    subSlogan:
      "피부과 전문의 2인이 3D 정밀 진단을 바탕으로 당신의 피부 결·두께·노화 속도에 맞춘 단 하나의 치료 계획을 설계합니다.",
    ceo: "한서윤 대표원장 (피부과 전문의)",
    bizNo: "000-11-00001",
    address: "서울특별시 강남구 도산대로 000길 00, 4~5층",
    transit: "수인분당선 압구정로데오역 0번 출구 도보 4분 / 건물 내 발렛파킹 지원",
    phone: "02-0000-1100",
    email: "hello@vernoa-derm.example",
    instagram: "@vernoa_derm_sample",
    youtube: "베르노아 피부과 TV",
    portfolioNotice:
      "※ 본 웹사이트의 상호, 주소, 연락처, 의료진 성명 및 수치는 포트폴리오 제작을 위해 창작된 가상 브랜드 정보입니다.",
  },
  navLeft: [
    { id: "brand", label: "브랜드", href: "#space-philosophy" },
    { id: "clinic", label: "진료클리닉", href: "#signature-clinics" },
    { id: "doctors", label: "의료진", href: "#specialists" },
  ],
  navRight: [
    { id: "guide", label: "진료안내", href: "#journal-faq" },
    { id: "reservation", label: "예약·상담", href: "#reservation" },
  ],
  fullMenuGroups: [
    {
      title: "브랜드",
      eng: "BRAND",
      links: [
        { label: "베르노아 철학", href: "#space-philosophy" },
        { label: "1인 프라이빗 공간", href: "#space-philosophy" },
        { label: "보유 정품 장비", href: "#verified-devices" },
      ],
    },
    {
      title: "진료클리닉",
      eng: "CLINICS",
      links: [
        { label: "리프팅 · 탄력", href: "#signature-clinics" },
        { label: "색소 · 미백", href: "#signature-clinics" },
        { label: "스킨부스터 · 재생", href: "#signature-clinics" },
        { label: "여드름 · 모공 · 흉터", href: "#signature-clinics" },
      ],
    },
    {
      title: "의료진",
      eng: "DOCTORS",
      links: [
        { label: "전문의 소개", href: "#specialists" },
        { label: "학술 · 피부 칼럼", href: "#journal-faq" },
      ],
    },
    {
      title: "진료안내 · 예약",
      eng: "GUIDE",
      links: [
        { label: "진료시간 · 오시는 길", href: "#footer" },
        { label: "공지사항 · FAQ", href: "#journal-faq" },
        { label: "온라인 진료 예약", href: "#reservation" },
      ],
    },
  ],
  hero: {
    kicker: "VERNOA DERMATOLOGY · PRIVATE MEDICAL AESTHETICS",
    headlineLine1: "과하지 않은 진단,",
    headlineLine2: "오래 머무는 피부의 균형.",
    subCopy:
      "피부과 전문의 2인이 3D 정밀 진단을 바탕으로 당신의 피부 결·두께·노화 속도에 맞춘 단 하나의 치료 계획을 설계합니다.",
    primaryCta: "진료 예약하기",
    secondaryCta: "피부 고민별 프로그램 보기",
    image: "/media/derm-hero-01.png",
  },
  trustMetrics: [
    {
      label: "전문의 비율",
      value: "100%",
      desc: "대한피부과학회 인증 피부과 전문의 직접 상담·시술",
    },
    {
      label: "1인 프라이빗 룸",
      value: "12실",
      desc: "상담·시술·진정 케어를 분리한 독립 동선 설계",
    },
    {
      label: "보유 레이저·리프팅",
      value: "24대",
      desc: "피부층·병변별 맞춤 파장 복합 장비 운용",
    },
    {
      label: "정품 인증 준수",
      value: "100%",
      desc: "시술 전 정품 팁·바이알 현장 개봉 확인제",
    },
  ],
  principles: [
    {
      num: "01",
      eng: "DIAGNOSIS FIRST",
      title: "3D 피부층 정밀 분석",
      desc: "시술을 권하기 전에 3D 피부 분석 장비로 진피층 두께, 잠재 색소, 탄력 저하 원인을 정밀 판독한 뒤 필요한 치료만 설계합니다.",
    },
    {
      num: "02",
      eng: "VERIFIED & TRANSPARENT",
      title: "시술 전 정품 개봉 확인",
      desc: "모든 리프팅 팁과 스킨부스터 바이알은 시술 직전 환자 앞에서 직접 개봉하고 정품 인증 및 정량을 투명하게 확인합니다.",
    },
    {
      num: "03",
      eng: "PRIVATE RECOVERY",
      title: "12개 1인 프라이빗 룸",
      desc: "대기부터 클렌징, 마취, 시술, 진정 관리까지 타인과 마주치지 않는 독립 1인 룸 동선으로 온전한 회복 시간을 보호합니다.",
    },
  ],
  concerns: [
    {
      id: "c1",
      tag: "#턱선·볼처짐",
      programTitle: "3D 맞춤 초음파·고주파 듀얼 리프팅",
      clinicId: "lifting",
      reservationTag: "리프팅·탄력",
      summary:
        "초음파 피부층 측정으로 볼 패임 위험 부위는 피하고, 근막층(SMAS)과 진피 탄력을 균형 있게 설계합니다.",
      duration: "약 60분 (진단·마취 포함)",
      downtime: "당일 세안·메이크업 가능",
      image: "/media/derm-device-01.png",
    },
    {
      id: "c2",
      tag: "#기미·잡티·칙칙함",
      programTitle: "듀얼 파장 저자극 색소 토닝",
      clinicId: "pigment",
      reservationTag: "색소·미백",
      summary:
        "표피·진피 색소 비율을 정밀 판독한 뒤 멜라닌 세포를 자극하지 않는 저출력 복합 파장으로 안정적 개선을 유도합니다.",
      duration: "약 40분 (진정 관리 포함)",
      downtime: "일상생활 즉시 복귀",
      image: "/media/derm-device-03.png",
    },
    {
      id: "c3",
      tag: "#속건조·잔주름",
      programTitle: "진피 밀도 회복 스킨부스터",
      clinicId: "booster",
      reservationTag: "스킨부스터",
      summary:
        "정품 바이알을 현장 개봉하여 얇아진 진피층에 균일한 깊이로 주입, 피부 장벽과 수분 보유력을 근본적으로 회복합니다.",
      duration: "약 50분 (연고 마취 포함)",
      downtime: "미세 엠보싱 24~48시간",
      image: "/media/derm-space-01.png",
    },
    {
      id: "c4",
      tag: "#넓은모공·여드름흉터",
      programTitle: "마이크로 니들 고주파 + 서브시전",
      clinicId: "acne-scar",
      reservationTag: "여드름·흉터",
      summary:
        "피부 타입에 맞춘 0.5~2.0mm 니들 고주파와 유착 박리 서브시전을 결합해 늘어진 모공과 패인 흉터를 단계별 복원합니다.",
      duration: "약 60분 (진정 팩 포함)",
      downtime: "미세 붉은기 2~3일",
      image: "/media/derm-device-02.png",
    },
    {
      id: "c5",
      tag: "#붉은기·예민피부",
      programTitle: "혈관 진정 레이저 + 장벽 리페어",
      clinicId: "pigment",
      reservationTag: "색소·미백",
      summary:
        "확장된 미세 혈관에 선택적으로 반응하는 파장과 피부 장벽 재생 관리를 병행해 홍조와 예민도를 함께 낮춥니다.",
      duration: "약 45분",
      downtime: "당일 가벼운 일상 가능",
      image: "/media/derm-device-04.png",
    },
    {
      id: "c6",
      tag: "#결혼·중요한일정",
      programTitle: "다운타임 최소화 원데이 광채 케어",
      clinicId: "booster",
      reservationTag: "스킨부스터",
      summary:
        "히알루론산 보습 복합 성분과 초음파 침투 관리를 결합해 멍·붓기 부담 없이 맑은 윤기와 수분감을 채웁니다.",
      duration: "약 50분",
      downtime: "다운타임 거의 없음",
      image: "/media/derm-space-03.png",
    },
  ] as ConcernTag[],
  clinics: [
    {
      id: "lifting",
      num: "01",
      eng: "LIFTING",
      title: "커스텀 리프팅 클리닉",
      shortDesc: "근막층(SMAS)부터 진피까지 두께별 에너지 배분",
      image: "/media/derm-clinic-01.png",
      reservationTag: "리프팅·탄력",
      programs: [
        {
          id: "l1",
          name: "초음파 정밀 리프팅 (HIFU 커스텀)",
          summary:
            "피부 깊숙한 근막층(SMAS)에 열 응고점을 형성해 처진 윤곽선을 정교하게 끌어올리는 비수술 리프팅",
          target: "이중턱·심부볼 처짐이 고민인 분, 얇아진 볼살 꺼짐은 피하면서 턱선만 정리하고 싶은 분",
          process: [
            "3D 피부층 초음파 측정 및 피하지방 두께 매핑",
            "부위별 카트리지(1.5mm / 3.0mm / 4.5mm) 샷 수 맞춤 설계",
            "정품 팁 환자 앞 개봉 확인 후 전문의 직접 시술",
            "진정 쿨링 마스크 및 애프터케어 안내",
          ],
          point: "볼 패임 위험 부위는 에너지를 낮추고 유지인대 주변에 집중 배분",
        },
        {
          id: "l2",
          name: "고주파 진피 타이트닝 (RF 리프팅)",
          summary:
            "진피층 전체에 균일한 고주파 열에너지를 전달해 콜라겐 수축과 장기적인 피부 밀도 개선을 유도",
          target: "잔주름과 모공 늘어짐이 동반된 분, 지방이 적은 얇은 피부의 탄력 개선을 원하는 분",
          point: "시술 직후 일상 복귀가 가능하며 2~3개월에 걸쳐 점진적으로 탄력감이 증가",
        },
        {
          id: "l3",
          name: "듀얼 레이어 복합 리프팅 (초음파 + 고주파)",
          summary:
            "깊은 근막층의 당김과 얕은 진피층의 탄력을 한 번의 계획 안에서 조화롭게 설계하는 시그니처 프로그램",
          target: "윤곽 처짐과 피부 결 탄력 저하가 동시에 진행된 30~50대 고객",
          point: "피부 자극을 줄이기 위해 당일 병행 또는 2주 간격 분할 프로토콜 중 개인별 선택",
        },
      ],
    },
    {
      id: "pigment",
      num: "02",
      eng: "PIGMENT",
      title: "저자극 색소 클리닉",
      shortDesc: "기미 악화를 막는 복합 파장 타깃팅",
      image: "/media/derm-clinic-02.png",
      reservationTag: "색소·미백",
      programs: [
        {
          id: "p1",
          name: "저자극 듀얼 토닝 (기미 · 복합 색소)",
          summary:
            "멜라닌 세포를 과도하게 자극하지 않는 다중 파장 조합으로 재발이 잦은 기미를 안정적으로 완화",
          target: "레이저 후 오히려 기미가 짙어진 경험이 있는 분, 얇고 붉은기가 동반된 기미 피부",
          process: [
            "우드램프·편광 색소 촬영",
            "표피/진피 색소 비율 판독",
            "저출력 복합 레이저 시술",
            "미백 이온 진정 관리",
          ],
          point: "1~2주 간격으로 피부 장벽 회복을 확인하며 출력 단계적 조절",
        },
        {
          id: "p2",
          name: "피코 타깃 잡티 · 흑자 제거",
          summary:
            "피코초 단위의 짧은 펄스 폭으로 주변 조직 열 손상을 최소화하며 주근깨·흑자·잡티 색소를 선택적으로 분해",
          target: "경계가 뚜렷한 잡티·주근깨·검버섯을 적은 횟수로 정리하고 싶은 분",
          point: "시술 후 미세 딱지가 5~7일간 형성될 수 있으며 자외선 차단과 보습 관리가 중요",
        },
        {
          id: "p3",
          name: "홍조 · 혈관 진정 레이저",
          summary:
            "확장된 미세 혈관에 선택적으로 반응하는 파장을 이용해 안면홍조와 여드름 붉은 자국을 완화",
          target: "온도 변화에 쉽게 붉어지는 피부, 여드름 회복 후 남은 붉은 흔적이 오래가는 분",
          point: "혈관 치료와 피부 장벽 재생 케어를 병행해 민감도 자체를 낮추는 방향 설계",
        },
      ],
    },
    {
      id: "booster",
      num: "03",
      eng: "BOOSTER",
      title: "진피 재생 클리닉",
      shortDesc: "무너진 콜라겐과 피부 장벽의 근본 회복",
      image: "/media/derm-clinic-03.png",
      reservationTag: "스킨부스터",
      programs: [
        {
          id: "b1",
          name: "폴리뉴클레오티드(PN) 진피 리페어",
          summary:
            "생체 적합 성분을 진피층에 미세 주입해 얇아진 피부 두께와 손상된 장벽의 자생력을 돕는 재생 프로그램",
          target: "잦은 시술이나 건조함으로 피부가 얇고 예민해진 분, 눈가·볼 잔주름이 고민인 분",
          process: [
            "마취 크림 30분 도포",
            "정품 주사기 현장 개봉 확인",
            "균일 깊이 손주사/전용 인젝터 선택 시술",
            "LED 진정 케어",
          ],
          point: "시술 후 1~2일간 미세 엠보싱 현상이 나타날 수 있으며 자연스럽게 흡수됨",
        },
        {
          id: "b2",
          name: "자가 콜라겐 생성 부스터",
          summary:
            "진피 내 섬유아세포를 자극해 수주에 걸쳐 자연스러운 볼륨감과 탄력 결을 채우는 프로그램",
          target: "필러의 이물감이 부담스럽고 자연스러운 피부 탄력·미세 볼륨 회복을 원하는 분",
          point: "4주 간격 3회 권장, 과교정 없이 본인의 피부 결을 살리는 디자인",
        },
        {
          id: "b3",
          name: "원데이 고보습 물광 · 장벽 케어",
          summary:
            "히알루론산 보습 복합 성분과 초음파 침투 관리를 결합해 다운타임 없이 윤기와 수분감을 회복",
          target: "촬영·결혼식 등 중요한 일정을 1~2주 앞둔 분, 환절기 극심한 속건조가 고민인 분",
          point: "멍·붓기 부담을 최소화한 비침습 또는 초미세 시술 옵션 제공",
        },
      ],
    },
    {
      id: "acne-scar",
      num: "04",
      eng: "SCAR & PORE",
      title: "여드름·흉터 클리닉",
      shortDesc: "재발 원인 차단부터 패인 흉터 단계별 복원",
      image: "/media/derm-clinic-04.png",
      reservationTag: "여드름·흉터",
      programs: [
        {
          id: "s1",
          name: "피지선 타깃 여드름 진정 프로그램",
          summary:
            "반복되는 화농성·좁쌀 여드름의 원인인 과잉 피지 분비와 모낭 염증을 근본적으로 조절",
          target: "약 복용이 부담스럽거나 같은 부위에 여드름이 반복 재발하는 성인·청소년",
          process: [
            "피지 분포 분석",
            "저자극 압출·스케일링",
            "피지선 타깃 레이저",
            "진정 모델링 팩",
          ],
          point: "피부 장벽 자극을 최소화하며 염증 재발 주기를 체계적으로 관리",
        },
        {
          id: "s2",
          name: "마이크로 니들 고주파 (모공 · 피부결)",
          summary:
            "미세 절연 바늘을 통해 진피층에만 선택적으로 고주파를 전달해 늘어진 세로 모공과 피지선을 동시에 개선",
          target: "T존·앞볼 넓은 모공, 번들거림과 탄력 저하가 함께 고민인 분",
          point: "피부 타입에 따라 니들 깊이를 0.5mm~2.0mm 범위에서 맞춤 설정",
        },
        {
          id: "s3",
          name: "단계별 패인 흉터 복원 (서브시전 + 재생 레이저)",
          summary:
            "흉터 하부의 섬유화된 유착 조직을 부드럽게 박리한 뒤 새 살이 차오르도록 재생 에너지를 결합",
          target: "박스카형·롤링형·아이스픽형 등 복합 여드름 흉터로 피부 요철이 고민인 분",
          point: "흉터 형태별 맞춤 기법 적용, 3~5회 이상 꾸준한 간격 치료로 점진적 개선",
        },
      ],
    },
  ] as ClinicCategory[],
  medicalNotice: {
    title: "시술 전 안내 및 주의사항",
    body: "본 페이지의 내용은 일반적인 의학 정보 제공을 목적으로 하며, 개인의 피부 상태·연령·기저 질환에 따라 적합한 시술 방법과 결과에는 차이가 있을 수 있습니다. 모든 피부과 시술은 드물게 홍반, 부기, 멍, 색소침착, 화상, 염증 등의 부작용이 발생할 수 있으므로 반드시 피부과 전문의와의 충분한 상담 및 진단 후 결정하시기 바랍니다.",
  },
  spaces: [
    {
      floor: "4F",
      kicker: "PRIVATE TREATMENT SUITE",
      title: "1인 프라이빗 시술 룸",
      desc: "타인의 시선 없이 클렌징부터 마취·시술까지 온전히 집중할 수 있는 독립형 1인 시술 공간입니다.",
      image: "/media/derm-space-01.png",
    },
    {
      floor: "5F",
      kicker: "DIAGNOSIS & CONSULTATION",
      title: "전문의 1:1 정밀 진단 스위트",
      desc: "3D 피부 분석 데이터를 보며 피부과 전문의와 충분한 시간 동안 치료 방향을 설계하는 공간입니다.",
      image: "/media/derm-space-02.png",
    },
    {
      floor: "4F",
      kicker: "CALM RECOVERY & POWDER",
      title: "프라이빗 파우더 · 진정 회복 룸",
      desc: "시술 직후 피부 온도를 안정시키고 여유롭게 일상을 준비할 수 있는 독립 회복·파우더 공간입니다.",
      image: "/media/derm-space-03.png",
    },
  ] as SpaceItem[],
  devices: [
    {
      id: "dev-1",
      code: "DEVICE 01 · HIFU",
      name: "초음파 정밀 리프팅 시스템",
      category: "근막층(SMAS) 타깃 리프팅",
      desc: "1.5mm · 3.0mm · 4.5mm 카트리지 조합과 실시간 초음파 영상 확인으로 볼 패임을 줄이고 윤곽을 정교하게 설계합니다.",
      image: "/media/derm-device-01.png",
    },
    {
      id: "dev-2",
      code: "DEVICE 02 · RF",
      name: "고주파 진피 타이트닝 시스템",
      category: "진피 콜라겐 밀도 개선",
      desc: "표피 온도를 실시간 모니터링하며 진피 전체에 균일한 열에너지를 전달해 얇은 피부의 탄력과 결을 개선합니다.",
      image: "/media/derm-device-02.png",
    },
    {
      id: "dev-3",
      code: "DEVICE 03 · PICO",
      name: "피코초 듀얼 파장 색소 레이저",
      category: "기미 · 잡티 · 복합 색소",
      desc: "짧은 펄스 폭으로 주변 열 손상을 줄이며 표피 잡티부터 재발이 잦은 진피성 기미까지 저자극으로 타깃팅합니다.",
      image: "/media/derm-device-03.png",
    },
    {
      id: "dev-4",
      code: "DEVICE 04 · 3D SCAN",
      name: "3D 광학 피부 정밀 진단기",
      category: "다중 편광 · 잠재 색소 분석",
      desc: "시술 전 모공·주름·잠재 색소·홍조 지표를 수치화해 과잉 시술 없이 객관적 근거에 기반한 치료 계획을 수립합니다.",
      image: "/media/derm-device-04.png",
    },
  ] as DeviceItem[],
  doctors: [
    {
      id: "han",
      num: "01",
      name: "한서윤 대표원장",
      title: "피부과 전문의",
      specialty: "프리미엄 안티에이징 리프팅(초음파 HIFU · 고주파 RF 복합), 스킨부스터, 맞춤 피부장벽 설계",
      careers: [
        "서울대학교 의과대학 졸업",
        "서울대학교병원 피부과 전공의 수료 및 전문의 취득",
        "대한피부과학회 정회원",
        "대한피부항노화학회 학술위원",
        "전) 서울권 피부과 전문의원 원장",
      ],
      message:
        "같은 에너지라도 피부 두께와 지방 분포에 따라 결과는 완전히 달라집니다. 얼굴의 고유한 인상을 해치지 않는 가장 자연스러운 탄력을 설계합니다.",
      schedule: "월 · 화 · 수 · 금 · 토 (목요일 휴진)",
      offDayIndex: 4,
      offDayLabel: "목요일",
      image: "/media/derm-doctor-01.png",
    },
    {
      id: "jung",
      num: "02",
      name: "정민재 원장",
      title: "피부과 전문의",
      specialty: "난치성 색소(기미·오타모반·잡티), 여드름·모공·패인 흉터 재건, 민감성 피부질환",
      careers: [
        "연세대학교 의과대학 졸업",
        "세브란스병원 피부과 전공의 수료 및 전문의 취득",
        "대한피부레이저학회 정회원",
        "대한여드름주사학회 정회원",
        "전) 수도권 피부과 색소클리닉 센터장",
      ],
      message:
        "색소와 흉터는 강한 출력보다 정확한 층별 타깃팅과 회복 주기가 핵심입니다. 피부 장벽을 지키면서 재발을 낮추는 치료에 집중합니다.",
      schedule: "월 · 화 · 목 · 금 · 토 (수요일 휴진)",
      offDayIndex: 3,
      offDayLabel: "수요일",
      image: "/media/derm-doctor-02.png",
    },
  ] as DoctorProfile[],
  journals: [
    {
      id: "j1",
      category: "진료안내",
      date: "2026-10-15",
      title: "[공지] 베르노아 피부과의원 1인 프라이빗 룸 예약제 운영 안내",
      summary: "쾌적한 대기 환경과 프라이버시 보호를 위해 100% 사전 예약 우선제로 운영됩니다.",
      body: "베르노아 피부과의원은 상담부터 시술, 진정 회복까지 독립된 1인 룸에서 진행될 수 있도록 사전 예약 우선제를 운영하고 있습니다. 당일 방문 시 대기 시간이 길어질 수 있으므로 온라인 예약 또는 대표전화(02-0000-1100)로 일정을 먼저 확인해 주시기 바랍니다.",
    },
    {
      id: "j2",
      category: "진료시간",
      date: "2026-10-02",
      title: "[안내] 화·목 직장인 야간 진료(20:30까지) 운영",
      summary: "퇴근 후에도 여유롭게 상담과 시술을 받으실 수 있도록 주 2회 야간 진료를 시행합니다.",
      body: "매주 화요일과 목요일은 오후 8시 30분까지 연장 진료를 진행합니다. 야간 진료 마지막 접수는 오후 7시 40분이며, 시술 종류에 따라 마취 시간이 별도로 필요할 수 있습니다.",
    },
    {
      id: "j3",
      category: "전문의 칼럼",
      date: "2026-09-20",
      title: "초음파(HIFU)와 고주파(RF) 리프팅, 내 피부 두께에는 어떤 선택이 맞을까?",
      summary: "처짐의 원인이 '근막 이완'인지 '진피 탄력 저하'인지에 따라 우선순위가 달라집니다.",
      body: "얼굴에 지방이 적고 피부 결이 얇아 잔주름이 고민이라면 진피층 밀도를 높이는 고주파 리프팅이 유리하며, 턱선과 심부볼의 윤곽 처짐이 두드러진다면 깊은 근막층에 작용하는 초음파 리프팅이 적합합니다. 정확한 선택은 초음파 영상으로 피부 두께를 확인한 뒤 결정하는 것이 안전합니다.",
    },
    {
      id: "j4",
      category: "전문의 칼럼",
      date: "2026-09-05",
      title: "스킨부스터 시술 전 꼭 확인해야 할 3가지",
      summary: "정품 개봉 여부, 주입 깊이, 회복 기간 안내 여부를 사전에 확인하세요.",
      body: "같은 스킨부스터 제품이라도 피부층의 어느 깊이에 균일하게 주입하느냐에 따라 흡수율과 엠보싱 지속 기간이 달라집니다. 시술 전 정품 박스 및 유효기간 확인 절차가 투명하게 이루어지는지 확인하는 것이 중요합니다.",
    },
  ] as JournalItem[],
  faqs: [
    {
      id: "f1",
      q: "초진 상담만 먼저 받고 시술은 다음에 결정해도 되나요?",
      a: "네, 가능합니다. 3D 피부 분석과 전문의 1:1 진단 후 충분한 설명을 들으신 뒤 당일 시술 또는 추후 일정을 자유롭게 선택하실 수 있습니다.",
    },
    {
      id: "f2",
      q: "상담실장이 아닌 피부과 전문의와 직접 상담하나요?",
      a: "베르노아 피부과의원은 피부 상태를 진단하고 시술 계획을 수립하는 핵심 과정을 모두 피부과 전문의가 직접 진행합니다.",
    },
    {
      id: "f3",
      q: "리프팅 시술 후 바로 세안이나 메이크업이 가능한가요?",
      a: "비침습 초음파·고주파 리프팅은 시술 당일부터 가벼운 세안과 메이크업이 가능합니다. 다만 사우나·격한 운동·음주는 1주일간 피하시는 것을 권장합니다.",
    },
    {
      id: "f4",
      q: "통증이 걱정되는데 수면마취도 가능한가요?",
      a: "기본적으로 연고 마취와 국소 냉각 시스템을 통해 통증을 줄이며, 통증에 매우 민감하신 경우 사전 문진 및 안전 평가를 거쳐 진정 마취 옵션을 안내해 드립니다.",
    },
    {
      id: "f5",
      q: "스킨부스터 시술 후 엠보싱(올록볼록함)은 얼마나 가나요?",
      a: "개인 피부 두께와 성분에 따라 차이가 있으나 보통 24~48시간 내에 자연스럽게 가라앉습니다. 중요한 일정이 있다면 최소 4~5일 전에 시술받으시는 것이 좋습니다.",
    },
    {
      id: "f6",
      q: "기미 레이저는 몇 회 정도 받아야 변화를 느끼나요?",
      a: "기미는 자극을 주면 쉽게 악화되므로 저출력으로 5~10회 이상 꾸준히 관리하는 것이 일반적입니다. 개인 색소 깊이에 따라 주기와 횟수를 조정합니다.",
    },
    {
      id: "f7",
      q: "주차는 편리한가요?",
      a: "건물 내 지하 주차장 및 발렛파킹 서비스를 지원합니다. 예약 확정 시 주차 안내 문자를 함께 보내드립니다.",
    },
    {
      id: "f8",
      q: "온라인으로 예약 신청하면 바로 확정되나요?",
      a: "온라인 신청은 '예약 접수(확인 대기)' 상태이며, 전담 코디네이터가 의료진 일정 확인 후 대표전화(02-0000-1100)로 확정 안내를 드립니다.",
    },
  ] as FaqItem[],
  nonBenefitItems: [
    { category: "리프팅", name: "초음파 커스텀 리프팅", unit: "300샷 기준", priceRange: "1,100,000 ~ 1,350,000원", note: "정품 팁 현장 개봉" },
    { category: "리프팅", name: "고주파 진피 타이트닝", unit: "600샷 기준", priceRange: "2,200,000 ~ 2,500,000원", note: "전용 팁 포함" },
    { category: "색소", name: "저자극 듀얼 색소 토닝", unit: "1회", priceRange: "150,000 ~ 220,000원", note: "진정 관리 포함" },
    { category: "색소", name: "피코 타깃 잡티 제거", unit: "1회 (전안면)", priceRange: "250,000 ~ 350,000원", note: "병변 수에 따라 상이" },
    { category: "스킨부스터", name: "PN 진피 리페어", unit: "2cc 기준", priceRange: "350,000 ~ 450,000원", note: "정품 인증서 제공" },
    { category: "스킨부스터", name: "자가 콜라겐 부스터", unit: "1바이알 기준", priceRange: "550,000 ~ 700,000원", note: "부위별 용량 상이" },
    { category: "흉터/모공", name: "마이크로 니들 고주파", unit: "1회", priceRange: "300,000 ~ 420,000원", note: "팁 비용 포함" },
    { category: "흉터/모공", name: "복합 여드름 흉터 케어", unit: "1회 (양볼)", priceRange: "400,000 ~ 600,000원", note: "서브시전 병행 시" },
    { category: "진단/제증명", name: "3D 정밀 피부 진단", unit: "1회", priceRange: "30,000원", note: "초진 시술 시 면제 가능" },
    { category: "진단/제증명", name: "일반 진단서 발급", unit: "1통", priceRange: "20,000원", note: "법정 상한 준수" },
  ] as NonBenefitItem[],
  hours: [
    { day: "월 · 수 · 금", time: "10:00 – 19:00", note: "점심시간 13:00 – 14:00" },
    { day: "화 · 목 (야간)", time: "10:00 – 20:30", note: "직장인 야간 예약 진료" },
    { day: "토요일", time: "10:00 – 15:00", note: "점심시간 없이 연속 진료" },
    { day: "일요일 · 공휴일", time: "휴진", note: "100% 사전 예약 우선제" },
  ],
  reservationOptions: {
    interests: ["리프팅·탄력", "색소·미백", "스킨부스터", "여드름·흉터", "일반 피부질환"],
    doctors: [
      { id: "한서윤 대표원장", label: "한서윤 대표원장 (목 휴진)", offDay: 4 },
      { id: "정민재 원장", label: "정민재 원장 (수 휴진)", offDay: 3 },
      { id: "전문의 배정 무관", label: "전문의 배정 무관", offDay: -1 },
    ],
    timeSlots: [
      { id: "오전 (10:00~12:30)", label: "오전 (10:00~12:30)", nightOnly: false },
      { id: "오후 (14:00~18:30)", label: "오후 (14:00~18:30)", nightOnly: false },
      { id: "화·목 야간 (19:00~20:00)", label: "화·목 야간 (19:00~20:00)", nightOnly: true },
    ],
  },
};
