# 레퍼런스 정밀 분석 · 1:1 복제 · 브랜드 치환 웹 구축 매뉴얼

> **적용 범위:** 병·의원, 전문직(법무·세무), 인테리어·건축, B2B 기업, 자사몰 등 **모든 신규·리뉴얼 웹사이트 프로젝트**에 그대로 적용할 수 있는 범용 실무 표준 매뉴얼입니다.  
> **핵심 원칙:** AI에게 백지에서 디자인을 창작시키면 천편일률적인 SaaS 템플릿(AI 티)으로 회귀합니다. 검증된 레퍼런스의 시각 구조·여백·인터랙션을 **1차로 1:1 복제해 검증한 뒤, 2차에서 고객사 브랜드·컬러·에셋으로 100% 치환**하는 2단계 파이프라인을 사용합니다.

---

## 전체 작업 파이프라인 요약

```text
Stage 0. 고객사 마스터 문서(SSOT) & 레퍼런스 URL·에셋 준비
   ↓
Stage 1. REA 기반 레퍼런스 정밀 분석 (DOM · CSS · JS · PC/모바일 캡처)
   ↓
Stage 2. 레퍼런스 1:1 구조·인터랙션 복제 (데이터/컴포넌트 분리) + 1차 검증
   ↓
Stage 3. 고객사 브랜드 치환 기획서 작성(뺄 것/살릴 것 확정) → 리브랜딩 적용
   ↓
Stage 4. 빌드 · API · PC(1440px)/모바일(390px) 자동·육안 검증 (DoD)
   ↓
Stage 5. Git 초기화(.gitignore 포함) 및 원격 저장소 푸시 (배포 준비 완료)
```

---

## Stage 0. 작업 전 필수 준비물 (SSOT 체크리스트)

작업을 시작하기 전에 아래 내용을 담은 **고객사 마스터 문서(`COMPANY_MASTER.md`)**를 1개 파일로 확정합니다. 모든 수치·카피·링크는 이 문서만 단일 기준(Single Source of Truth)으로 참조합니다.

| 항목 | 필수 기재 내용 |
| :--- | :--- |
| **공식 사업자 정보** | 국문/영문 상호(금지 오타 명시), 대표자명, 사업자등록번호, 주소(또는 비대면 여부), 대표 이메일, 세금계산서·증빙 기준 |
| **상담·전환 채널** | 문의 폼 엔드포인트(`POST /api/inquiry`), 공식 메신저 URL(카카오톡/네이버 톡톡 등), 직통 전화 노출 여부 |
| **브랜드 컬러 4톤** | Primary Dark, Primary Light, Single Accent, Surface/Silver + **금지 컬러(Ban List)** |
| **타이포 & 반응형** | 국문(`Pretendard` + `word-break: keep-all`), 영문 디스플레이(`Geist` 등), 히어로 `100svh`, `1440px`/`390px` `overflow-x: 0%` |
| **핵심 콘텐츠** | 타깃 업종, 3~4대 핵심 차별점, 상품/패키지 단가표(VAT 포함 여부·별도 실비 고지), 제작/서비스 프로세스, FAQ 4~6문항 |
| **법적·표기 기준** | (의료/전문직 등) 의료법 제56조 주의사항, 일반·민감정보 분리 동의 UI, 자체 R&D 시안일 경우 `CONCEPT / R&D` 라벨 필수 |
| **보유 에셋 인벤토리** | 다크/라이트 로고 SVG, 파비콘(`icon.svg`), 히어로 영상/포스터, 섹션별 이미지 경로 |
| **작업 폴더 규칙** | 기존 프로젝트 폴더 절대 미수정, 신규 독립 폴더(예: `project-ref-ver`)에서 진행 |

---

## Stage 1. REA 기반 레퍼런스 정밀 분석 (추측 금지)

레퍼런스 URL을 눈대중으로 추측하지 않고, **REA(`reverse-engineer-anything`)** 브라우저 시나리오 캡처(`capture_browser_scenario`)로 실제 렌더링 결과를 추출합니다.

### 1-1. 필수 추출 항목
1. **PC(`1440×900`) & Mobile(`390×844`) 초기 화면 스크린샷 + 전체 DOM HTML**
2. **스타일시트 & 스크립트 수치**:
   - 전체 섹션 순서, 배경색 교차 흐름(라이트 ↔ 다크 ↔ 포인트)
   - 컨테이너 최대 폭, 그리드 비율(예: 좌 40% : 우 60%, 3×2 카드, 2×2 카드), 상하 `padding` 및 `gap`
   - 타이포그래피 스케일(H1/디스플레이, H2, 카드 제목, 본문, 모바일 축소 비율)
3. **핵심 인터랙션 수식**:
   - 헤더 스크롤 테마 자동 전환(`data-header="light" | "dark"`)
   - `position: sticky` + 스크롤 회전/겹침(`page_rotate` 등) 계산식
   - 무한 마키(`requestAnimationFrame` 루프 및 호버 일시정지)
   - 아코디언 FAQ(단일 열림, `aria-expanded` 동기화), 모바일 드로어, 모달

### 1-2. 산출물
- 분석 결과를 표로 정리해 사용자에게 먼저 보고하고, **1차 복제(Clone) 진행 여부**를 승인받습니다.

---

## Stage 2. 레퍼런스 1:1 복제 (Clone-First)

고객사 정보를 바로 섞어 넣지 말고, **레퍼런스의 레이아웃·비율·인터랙션이 100% 동일하게 동작하는 뼈대**를 먼저 Next.js(App Router) + TypeScript로 구축합니다.

### 2-1. 2차 치환을 대비한 필수 아키텍처
- **데이터와 UI 완전 분리**: 모든 텍스트·메뉴·카드·FAQ·푸터 정보는 `src/data/siteContent.ts` 한 곳으로 분리합니다.
- **섹션별 컴포넌트화**: `Header`, `HeroSection`, `QuickMenu`, `ServiceSection`, `StrengthSection`, `PortfolioSection`, `ExperienceSection`, `ContactFaqSection`, `Footer`, `PrivacyModal` + 통합 스크롤 컨트롤러(`HomepageClone.tsx`).

### 2-2. 실전 함정 방지 체크포인트 (필수 준수)
1. **CSS `mask-image` CORS 깨짐 방지**:
   - 레퍼런스 헤더 로고나 아이콘이 CSS `mask: url(...)`을 쓰는 경우, 외부 URL을 그대로 참조하면 브라우저 CORS 정책으로 투명하게 사라집니다.
   - 반드시 마스크·배경용 UI SVG 파일은 로컬 `public/images/`에 내려받아 로컬 경로로 서빙합니다.
2. **Sticky 겹침 섹션의 헤더 테마 오감지 방지**:
   - `position: sticky` 섹션들이 겹칠 때 `for (const sec of sections)`에서 첫 매칭 시 `break`하면 아래 깔린 이전 섹션의 테마가 계속 잡힙니다.
   - **마지막(최상단에 덮인) 매칭 섹션**의 `data-header`를 채택하도록 구현합니다.
3. **CSS 문법 오류 & 레이아웃 점프 방지**:
   - 원본 CSS의 비표준 오타(예: `letter-spacing:.-6px;`)는 Next.js LightningCSS 빌드 오류를 유발하므로 정규화합니다.
   - `opacity: 0` 스크롤 트리거(AOS 등)로 뷰포트 밖 요소가 숨겨진 채 멈추는 트랩을 만들지 않습니다.
   - `html, body`에 `overflow-x: clip; max-width: 100%; word-break: keep-all;` 및 히어로 `height: 100svh;`를 적용합니다.

### 2-3. 1차 검증
- `npm run typecheck && npm run lint && npm run build` 통과
- PC(`1440px`)·모바일(`390px`) 전 섹션 스크린샷 육안 확인 후 사용자에게 1차 복제 완료 보고

---

## Stage 3. 고객사 기준 리브랜딩 & 콘텐츠 다이어트 (Subtract → Replace)

1차 복제가 검증되면, 바로 수정하지 않고 **리브랜딩 기획서(살릴 것 vs 뺄 것 vs 치환할 것)**를 먼저 제시해 승인받은 뒤 실행합니다.

### 3-1. 과감히 뺄 것 (Subtract)
- 브랜드 톤과 충돌하는 캐릭터 챗봇·과잉 팝업·무지개 그라데이션·원형 블러 글로우
- 타사 실적 수치, 타사 로고 마키, 타사 인증 마크
- 실제 제공하지 않는 불필요한 서브메뉴 및 대형 드롭다운
- 비대면 원칙 등 고객사 정책상 미노출해야 할 직통 전화 버튼(`tel:`)

### 3-2. 100% 치환할 것 (Replace)
1. **에셋 정리 및 교체**:
   - Stage 2에서 쓴 레퍼런스 임시 에셋(`public/images/`, 불필요 컴포넌트, `reference.css`)을 **완전히 삭제**합니다.
   - 고객사 공식 로고(`public/brand/`), 파비콘(`src/app/icon.svg`), 전용 미디어(`public/media/`)를 배치합니다.
2. **컬러 & 폰트 변수화 (`src/styles/brand.css`)**:
   - `:root` 토큰을 고객사 공식 4톤 컬러로 선언하고, 금지 컬러가 단 1곳도 남지 않게 치환합니다.
   - `layout.tsx`에 영문 디스플레이 폰트(`next/font/google`) + 국문 `Pretendard` + SEO/GEO용 `JSON-LD` 구조화 데이터를 탑재합니다.
3. **데이터 전면 교체 & 병합 오염 차단**:
   - `src/data/siteContent.ts`를 고객사 마스터 문서 기준으로 전면 덮어씁니다.
   - **필수 점검:** 교체 직후 `src/` 전체에서 레퍼런스 상호·도메인·구 상수명이 **0건**인지 문자열 검색(`Select-String` / `rg`)으로 확인해 파일 병합 오염을 원천 차단합니다.
4. **전환 동선 & 법적 컴플라이언스 구현**:
   - `src/app/api/inquiry/route.ts` (`POST /api/inquiry`) 구현: 필수값/연락처/이메일/동의 검증, 접수번호 반환, 추후 Webhook 연동 대비.
   - 일반 개인정보(필수) + 민감정보(선택) 분리 동의 체크박스 및 개인정보처리방침 모달 연결.
   - 패키지/상품 카드 클릭 시 문의 폼의 희망 항목이 자동 선택되며 스크롤 이동하도록 연동.
   - 자체 R&D·컨셉 시안에는 반드시 **`CONCEPT / R&D`** 배지를 카드 상단에 고정 표기.

---

## Stage 4. 최종 품질 검증 게이트 (Definition of Done)

아래 4가지 게이트를 **모두 통과**해야 작업 완료를 선언합니다.

### Gate 1. 정적 검증
```powershell
npm run typecheck
npm run lint
npm run build
```
- TypeScript 오류 `0건`, ESLint 경고/오류 `0건`, 프로덕션 빌드 성공 확인

### Gate 2. API 기능 검증 (`POST /api/inquiry`)
- 임시 `next start` 구동 후(종료 시 `finally`에서 `taskkill /F /T /PID`로 반드시 종료 — 백그라운드 서버 상시 방치 금지):
  - 필수값 누락/미동의 요청 → `HTTP 400` 반환 확인
  - 정상 요청 → `HTTP 200` + `ok: true` + 접수번호 반환 확인

### Gate 3. 자동 규칙 감사 (Headless Chrome CDP)
- **PC(`1440×900`) & Mobile(`390×844`)** 모두 `document.documentElement.scrollWidth <= window.innerWidth` (**가로 스크롤 0%**)
- 표시 이미지 깨짐(`complete && naturalWidth === 0`) **0건**
- 영문 브랜드 오타 `0건`, 레퍼런스 사이트명 잔여 `0건`, 금지 링크(`tel:` 등) `0건`
- 핵심 인터랙션 검증(React 19 state batching을 고려해 클릭 후 `120ms` 대기 후 DOM 속성 확인):
  - FAQ 아코디언 단일 전환(`aria-expanded`)
  - 패키지 버튼 클릭 → 문의 폼 선택값 동기화
  - 개인정보처리방침 모달 열기/닫기
  - 섹션 스크롤별 헤더 테마(`bg_black` ↔ `bg_white`) 전환

### Gate 4. 전 섹션 스크린샷 육안 검수 (필수)
- PC 전 섹션 + Mobile 핵심 섹션 스크린샷을 직접 눈으로 확인해 아래 항목을 최종 교정합니다:
  - 일반 사용자 화면에 개발자 표기(백틱, API 경로, 더미 텍스트)가 노출되지 않았는지
  - 밝은/어두운 배경 위 헤더 로고·메뉴 대비가 선명한지
  - 한글 줄바꿈(`keep-all`), 퀵메뉴/버튼 겹침, 카드 여백 균형이 자연스러운지

---

## Stage 5. Git 초기화 및 원격 저장소 푸시

Vercel·Netlify 등에 Root Directory 설정 없이 바로 연결할 수 있도록 **신규 프로젝트 폴더 자체를 Git 루트로 초기화**해 푸시합니다.

1. **`.gitignore` 필수 포함**: `/node_modules`, `/.next/`, `/out/`, `.env`, `.env*.local`, `*.tsbuildinfo`, `next-env.d.ts`
2. **초기화 · 커밋 · 푸시**:
   ```powershell
   git init -b main
   git remote add origin <원격_저장소_URL>
   git add -A
   git status -s
   git commit -m "feat: initial <브랜드명> homepage"
   git push -u origin main
   ```
3. **반영 확인**: `git ls-remote origin`으로 원격 `refs/heads/main` 커밋 해시 일치 및 `git status -s` clean 상태 확인

---

## 부록: 복사해서 바로 쓰는 범용 AI 작업 프롬프트 4종

아래 프롬프트의 `[대괄호]`만 프로젝트에 맞게 바꿔 단계별로 입력하면 동일한 품질을 재현할 수 있습니다.

### ① Stage 1 — 레퍼런스 정밀 분석 요청
```text
[마스터_문서_경로] 문서를 기준(SSOT)으로 삼고, reverse-engineer-anything(REA) 도구로
[레퍼런스_URL]을 PC(1440px)·모바일(390px) 기준으로 정밀 분석해줘.
추측하지 말고 실제 DOM·CSS·JS·스크린샷으로 아래 항목을 정리해 보고해줘.
1. 전체 섹션 순서, 그리드 비율, 여백(padding/gap), 타이포그래피 스케일
2. 스크롤 트리거, sticky/회전, 마키, 아코디언, 호버 등 핵심 인터랙션 수식
3. 히어로·CTA·포트폴리오·문의 전환 동선
기존 프로젝트 폴더는 수정하지 말고, 승인 전까지 코드는 작성하지 마.
```

### ② Stage 2 — 레퍼런스 1:1 복제 요청
```text
우선 우리 고객사 정보를 넣지 말고 [레퍼런스_URL]의 레이아웃·디자인·인터랙션을
신규 폴더 [신규_폴더_경로]에 Next.js(App Router) + TypeScript로 1:1 복제 구현하는 계획을 짜줘.
단, 2차 브랜드 치환이 쉽도록 콘텐츠 데이터(src/data/siteContent.ts)와 섹션 컴포넌트를 분리하고,
CSS mask SVG는 CORS 깨짐 방지를 위해 로컬로 배치해줘.
승인 후 구현하고 typecheck/lint/build 및 PC(1440px)·모바일(390px) 시각 검증까지 마쳐줘.
```

### ③ Stage 3 — 고객사 브랜드 치환 기획 및 적용 요청
```text
1차 복제가 잘 되었어. 이제 [마스터_문서_경로] 기준으로 우리 고객사 버전으로 바꾸는 기획서를 짜줘.
- 레퍼런스의 레이아웃 뼈대와 시그니처 인터랙션은 유지하되, 브랜드 톤에 안 맞는 요소(불필요한 챗봇/타사 수치/금지 컬러 등)는 과감히 빼줘.
- 공식 컬러 4톤, 보유 로고·미디어 에셋, 공식 단가/프로세스, POST /api/inquiry 문의 폼 및 일반·민감정보 분리 동의 UI로 100% 치환해줘.
- 구현 후 구 레퍼런스 잔여 코드 0건, typecheck/lint/build, API(400/200), PC(1440px)·모바일(390px) 가로 스크롤 0% 및 전 섹션 스크린샷 육안 검수까지 완료해줘.
```

### ④ Stage 5 — Git 푸시 요청
```text
[신규_폴더_경로]만 프로젝트 루트로 .gitignore(node_modules, .next, .env 제외) 작성 후
[원격_GitHub_URL]의 main 브랜치로 푸시하고 원격 해시 일치까지 확인해줘.
```
