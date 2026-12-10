# 이주은 | 프론트엔드 포트폴리오

> 팀 프로젝트와 개인 프로젝트를 한곳에서 둘러보고, 관심 있는 작업의 구현 과정까지 확인할 수 있도록 설계한 개인 포트폴리오입니다.

[포트폴리오 보기](https://jueun-lee-698u-three.vercel.app/) · [GitHub 저장소](https://github.com/dlwndmsindiyo-juju/jueun-lee)

## 01. 설계 방향

첫 화면에서는 대표 프로젝트를 이미지로 보여주고, 프로젝트 목록에서는 작업 유형과 역할, 사용 기술을 비교할 수 있도록 구성했습니다. 더 자세히 보고 싶은 작업은 별도의 상세 페이지에서 확인할 수 있습니다. **첫인상 → 프로젝트 요약 → 작업 과정** 순으로 정보의 깊이가 달라지도록 각 화면의 역할을 나눴습니다.

메인 페이지는 **Home → Skills → Education → Project → Connect** 순서입니다. 헤더에서 필요한 섹션으로 바로 이동할 수 있고, 화면을 스크롤하면 현재 보고 있는 섹션이 메뉴에 표시됩니다. 프로젝트는 팀 작업과 개인 작업으로 구분했습니다.

## 02. 화면 구성

| 화면 | 구성과 역할 |
| --- | --- |
| **Home** | 인트로 타이틀, 프로젝트 비주얼을 보여주는 3D 캐러셀, 프로필 소개 |
| **Skills** | 언어·프레임워크·라이브러리와 작업 도구를 구분해 표시 |
| **Education** | 교육 과정과 팀 프로젝트에서 수행한 주요 활동 정리 |
| **Project** | 팀·개인 작업을 카드로 구분하고 각 작업의 역할, 요약, 기술 스택 제시 |
| **Project Detail** | 프로젝트별 소개와 구현 내용을 공통 상세 화면에서 표시 |
| **Connect** | 이메일과 GitHub 링크 제공 |

### 프로젝트 탐색 흐름

```text
히어로의 대표 이미지 선택
  → 메인 페이지의 해당 프로젝트 카드로 이동
      ├─ 홈페이지 보기 → 실제 프로젝트 배포 사이트
      └─ 작업 과정 보기 → 포트폴리오 안의 프로젝트 상세
```

히어로는 같은 페이지의 카드로 이동하는 링크로, 카드에는 **실행 결과를 보는 링크**와 **작업 과정을 읽는 링크**를 따로 뒀습니다.

## 03. 주요 구현

### 히어로 인터랙션

CSS의 3D 변환으로 프로젝트 이미지를 원형으로 배치하고, GSAP으로 회전과 드래그 움직임을 제어했습니다. 마우스·터치 드래그, 이전·다음 버튼과 방향키로 이미지를 탐색할 수 있고, 자동 회전은 정지할 수 있습니다. 드래그를 끝냈을 때 링크가 실수로 열리지 않도록 클릭과 드래그를 구분했습니다. Apple TV와 Razer의 대표 이미지는 GIF를 사용합니다.

### 인트로와 스크롤 등장 효과

인트로는 같은 브라우저 탭에서 반복 재생되지 않도록 `sessionStorage`에 표시 여부를 저장합니다. 인트로 이후에는 `IntersectionObserver`로 콘텐츠가 화면에 들어오는 시점을 감지하고, 한 번 나타난 요소는 다시 관찰하지 않습니다. 모션 감소 설정이 켜져 있으면 인트로를 생략하고 캐러셀 자동 회전을 기본 정지 상태로 시작합니다.

### 프로젝트 데이터와 라우팅

- **`portfolio.js`**: 스킬·교육·연락처와 프로젝트 카드의 그룹·표시 순서를 관리합니다.
- **`projectDetails.js`**: 프로젝트별 이미지, 소개, 기술 스택과 상세 콘텐츠를 관리합니다. 카드에 필요한 요약·기술 정보는 같은 프로젝트 데이터에서 가져옵니다.
- **`ProjectDetail.jsx`**: React Router의 `/project/:slug`로 들어온 값을 바탕으로 콘텐츠를 선택하고, 공통 상세 화면에 전달합니다.
- **`vercel.json`**: `/project/:slug`로 직접 접속하거나 새로고침해도 React Router가 페이지를 표시할 수 있도록 `index.html`로 연결합니다.

## 04. 프로젝트

| 프로젝트 | 구분 | 소개 |
| --- | --- | --- |
| [BALENCIAGA](https://jueun-lee-698u-three.vercel.app/project/balenciaga) | 팀 | 브랜드 웹사이트 리뉴얼 및 반응형 퍼블리싱 |
| [Apple TV](https://jueun-lee-698u-three.vercel.app/project/apple-tv) | 팀 | 콘텐츠 탐색·검색과 스포츠 홈을 구성한 OTT 리뉴얼 |
| [Razer](https://jueun-lee-698u-three.vercel.app/project/razer) | 팀 | 3D 제품 미리보기와 고객지원 챗봇을 갖춘 게이밍 기어 스토어 리뉴얼 |
| [TORRIDEN](https://jueun-lee-698u-three.vercel.app/project/torriden) | 개인 | 브랜드 정체성과 스토리를 보여주는 웹사이트 제작 |

## 05. 포트폴리오 기술 스택

| 기술 | 사용한 곳 |
| --- | --- |
| **React · JavaScript** | 메인 섹션과 프로젝트 카드·상세 화면을 컴포넌트로 구성 |
| **React Router** | 메인·프로젝트 상세 페이지와 섹션 이동 |
| **CSS** | 반응형 레이아웃, 캐러셀의 3D 배치, 인터랙션 스타일 |
| **GSAP** | 히어로 캐러셀의 회전과 드래그 애니메이션 |
| **Vite · ESLint** | 개발 서버, 배포 빌드, 코드 검사 |
| **GitHub · Vercel** | 소스 관리 및 사이트 배포 |

위 표는 **포트폴리오 사이트 자체**에 사용한 기술입니다. 각 프로젝트에 사용한 기술은 해당 카드와 상세 페이지에 별도로 표시합니다.

## 06. 주요 폴더 구조

```text
jueun-lee/
├── public/
│   └── images/
│       └── carousel/             # 대표 프로젝트 이미지와 GIF
├── src/
│   ├── assets/
│   │   └── skills/               # 기술 스택 아이콘
│   ├── components/
│   │   ├── Header.jsx            # 섹션 메뉴 및 현재 섹션 표시
│   │   ├── HeroSection.jsx       # 히어로와 프로필 구성
│   │   ├── HeroCarousel.jsx      # 3D 캐러셀과 프로젝트 앵커 링크
│   │   ├── Project.jsx           # 팀·개인 프로젝트 카드 목록
│   │   ├── ProjectDetailContent.jsx
│   │   └── ProjectCard.css
│   ├── data/
│   │   ├── portfolio.js          # 메인 섹션과 프로젝트 카드 데이터
│   │   └── projectDetails.js     # 프로젝트별 상세 데이터
│   ├── hooks/
│   │   ├── useIntro.js           # 인트로 재생 상태 관리
│   │   └── usereveal.js          # 스크롤 진입 감지
│   ├── pages/
│   │   └── ProjectDetail.jsx      # 프로젝트 상세 페이지
│   ├── utils/
│   │   └── layout.js
│   ├── App.jsx                   # 메인 섹션 조립 및 라우팅
│   └── main.jsx                  # 앱 시작점
├── package.json
└── vercel.json                  # 상세 경로용 배포 설정
```

## 07. 로컬 실행

```bash
git clone https://github.com/dlwndmsindiyo-juju/jueun-lee.git
cd jueun-lee
npm ci
npm run dev
```

터미널에 표시되는 로컬 주소로 접속합니다. 배포용 빌드는 `npm run build`, 코드 검사는 `npm run lint`로 실행합니다.
