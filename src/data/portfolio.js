import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import jsIcon from "../assets/skills/javascript.svg";
import tsIcon from "../assets/skills/typescript.svg";
import reactIcon from "../assets/skills/react.svg";
import nextIcon from "../assets/skills/nextjs.svg";
import nodeIcon from "../assets/skills/node-js.svg";
import sassIcon from "../assets/skills/sass.svg";
import twIcon from "../assets/skills/tailwindcss.svg";
import gitIcon from "../assets/skills/git.svg";
import figmaIcon from "../assets/skills/figma.svg";
import psIcon from "../assets/skills/photoshop.svg";
import aiIcon from "../assets/skills/illustrator.svg";
import ghIcon from "../assets/skills/github.svg";
import gsapIcon from "../assets/skills/gsap.svg";
import swiperIcon from "../assets/skills/swiper.svg";
import openaiIcon from "../assets/skills/openAi.svg";
import notionIcon from "../assets/skills/notion.svg";
import slackIcon from "../assets/skills/slack.svg";
import firebaseIcon from "../assets/skills/firebase.svg";
import zustandIcon from "../assets/skills/zustand.svg";
import vercelIcon from "../assets/skills/vercel.svg";
import balenciagaCard from "/images/carousel/balenciaga.jpg";
import appleTvImage from "/images/carousel/apple-tv.gif";
import torridenImage from "/images/carousel/torriden.jpg";
import razerImage from "/images/carousel/razer.gif";
import { projectDetails } from "./projectDetails";

export const skills = {
  title: "Skills",
  description: "프로젝트에서 사용한 기술과 작업 도구입니다.",
  groups: [
    {
      label: "Language / Framework / Library",
      items: [
        { name: "HTML", icon: htmlIcon, strong: true },
        { name: "CSS", icon: cssIcon, strong: true },
        { name: "JavaScript", icon: jsIcon, strong: true },
        { name: "TypeScript", icon: tsIcon },
        { name: "React.js", icon: reactIcon, strong: true },
        { name: "Next.js", icon: nextIcon },
        { name: "Node.js", icon: nodeIcon },
        { name: "Scss", icon: sassIcon, strong: true },
        { name: "Tailwind css", icon: twIcon, strong: true },
        { name: "Git", icon: gitIcon },
        { name: "Firebase", icon: firebaseIcon },
        { name: "Zustand", icon: zustandIcon },
      ],
    },
    {
      label: "Tools / Analytics / Plugins",
      items: [
        { name: "Figma", icon: figmaIcon },
        { name: "Photoshop", icon: psIcon },
        { name: "Illustrator", icon: aiIcon },
        { name: "GitHub", icon: ghIcon },
        { name: "Vercel", icon: vercelIcon },
        { name: "GSAP", icon: gsapIcon },
        { name: "Swiper", icon: swiperIcon },
        { name: "OpenAI", icon: openaiIcon, strong: true },
        { name: "Notion", icon: notionIcon, strong: true },
        { name: "Slack", icon: slackIcon, strong: true },
      ],
    },
  ],
};

export const education = {
  title: "Education",
  description: "팀 프로젝트에서 구조 설계와 프론트엔드 개발을 맡았습니다.",
  org: "이젠아카데미 부트캠프",
  badge: "수료",
  course: "UXUI디자인 웹 프론트엔드개발 부트캠프",
  location: "서울",
  period: "2026.06.30 ~ 2026.12.15",
  achievementsTitle: "주요 활동 및 성과",
  highlightPhrases: [
    "팀장과 프론트엔드 메인 개발",
    "직접 설계하고, AI를 구현 보조 도구로 활용",
  ],
  achievements: [
    "2·3차 팀 프로젝트에서 팀장과 프론트엔드 메인 개발 담당",
    "프론트엔드 구조와 컴포넌트를 직접 설계하고, AI를 구현 보조 도구로 활용",
    "HTML · CSS · JavaScript · React · TypeScript로 웹 화면 구현",
    "Figma와 OpenAI를 활용한 UI 디자인과 서비스 기획",
    "사용성 테스트 결과를 바탕으로 메뉴 구조와 카테고리 개선",
    "팀 프로젝트 기획서 작성, 방향 정리와 팀원 피드백 반영",
    "Git·GitHub로 코드 공유와 변경 이력 관리",
    "Vercel·GitHub Pages로 배포하고 경로·화면 표시 문제 수정",
    "README에 주요 기능과 실행 방법 정리",
  ],
};
// 카드 데이터. 상세 페이지는 같은 id의 projectDetails 데이터를 사용합니다.
export const projects = {
  title: "Project",
  groups: [
    {
      label: "01 / TEAM PROJECT",
      items: [
        {
          id: "balenciaga",
          title: "BALENCIAGA",
          roleLabel: "웹 디자인 및 퍼블리싱 · 헤더·서브페이지",
          cardSummary:
            "브랜드 분위기를 유지하며 헤더, 여성 상의 목록과 뉴욕 캠페인 화면을 구현",
          subtitle: "01 / 발렌시아가 리뉴얼 프로젝트",
          summary: projectDetails.balenciaga.summary,
          stack: projectDetails.balenciaga.stack,
          image: balenciagaCard,
          detailHref: "/project/balenciaga",
          link: projectDetails.balenciaga.link,
        },
        {
          id: "appleTv",
          title: "Apple TV",
          roleLabel: "팀장 · 프론트엔드 메인 개발",
          cardSummary:
            "로그인·검색·프로필별 찜 목록과 AI 어시스트를 활용한 취향 기반 콘텐츠 추천 기능을 구현한 OTT 리뉴얼",
          subtitle: "02 / Apple TV OTT 리뉴얼 프로젝트",
          summary: projectDetails["apple-tv"].summary,
          stack: projectDetails["apple-tv"].stack,
          image: appleTvImage,
          detailHref: "/project/apple-tv",
          link: projectDetails["apple-tv"].link,
        },
        {
          id: "razer",
          title: "Razer",
          roleLabel: "팀장 · 프론트엔드 단독 개발",
          cardSummary:
            "쇼핑·고객지원 챗봇과 3D 제품 미리보기를 구현한 게이밍 기어 쇼핑몰 리뉴얼",
          subtitle: "03 / Razer 게이밍 기어 쇼핑몰 리뉴얼 프로젝트",
          summary: projectDetails.razer.summary,
          stack: projectDetails.razer.stack,
          image: razerImage,
          detailHref: "/project/razer",
          link: projectDetails.razer.link,
        },
      ],
    },
    {
      label: "02 / PERSONAL PROJECT",
      items: [
        {
          id: "torriden",
          title: "TORRIDEN",
          roleLabel: "브랜드 사이트 제작 · UI 설계 및 퍼블리싱",
          cardSummary:
            "브랜드가 가지고 있는 정체성과 스토리로 UI설계 및 제작한 프로젝트",
          subtitle: "토리든 브랜드 사이트 제작 프로젝트",
          summary: projectDetails.torriden.summary,
          stack: projectDetails.torriden.stack,
          image: torridenImage,
          link: projectDetails.torriden.link,
          detailHref: "/project/torriden",
        },
        {
          id: "abib",
          title: "ABIB",
          roleLabel: "메인홈 클론 코딩 · 반응형 웹 퍼블리싱",
          cardSummary:
            "HTML·CSS·Vanilla JavaScript로 메인홈 클론코딩 및 상품 탐색 인터랙션 구현",
          subtitle: "아비브 메인홈 클론코딩",
          summary: projectDetails.abib.summary,
          stack: projectDetails.abib.stack,
          image: projectDetails.abib.image,
          link: projectDetails.abib.link,
          detailHref: "/project/abib",
        },
      ],
    },
  ],
};

export const connect = {
  title: "Connect",
  items: [
    {
      label: "dlwndmsindiyo@gmail.com",
      href: "mailto:dlwndmsindiyo@gmail.com",
    },
    {
      label: "https://github.com/dlwndmsindiyo-juju",
      href: "https://github.com/dlwndmsindiyo-juju",
      external: true,
    },
  ],
};

export const footer = {
  menuTitle: "MENU",
  menu: [
    { label: "Home", href: "#home" },
    { label: "Project", href: "#project" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
  ],
  connectTitle: "CONNECT",
  connect: [
    { label: "Email", href: "mailto:dlwndmsindiyo@gmail.com" },
    {
      label: "GitHub",
      href: "https://github.com/dlwndmsindiyo-juju",
      external: true,
    },
  ],
  bigText: ["Frontend", "Developer"],
  copyright: "©2026 LeeJuEun. All Rights Reserved.",
};
