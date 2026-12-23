import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import jsIcon from "../assets/skills/javascript.svg";
import tsIcon from "../assets/skills/typescript.svg";
import reactIcon from "../assets/skills/react.svg";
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
import claudeIcon from "../assets/skills/claudeIcon.svg";
import notionIcon from "../assets/skills/notion.svg";
import slackIcon from "../assets/skills/slack.svg";
import firebaseIcon from "../assets/skills/firebase.svg";
import zustandIcon from "../assets/skills/zustand.svg";
import vercelIcon from "../assets/skills/vercel.svg";
import balenciagaCard from "/images/carousel/balenciaga.jpg";
import appleTvImage from "/images/carousel/apple-tv.gif";
import razerImage from "/images/carousel/razer.gif";
import { projectDetails } from "./projectDetails";

export const skills = {
  title: "Skills",
  description: "프로젝트 활용 기술과 개발·협업 도구입니다.",
  groups: [
    {
      label: "PROJECT SKILLS",
      items: [
        { name: "HTML", icon: htmlIcon, strong: true },
        { name: "CSS", icon: cssIcon, strong: true },
        { name: "JavaScript", icon: jsIcon, strong: true },
        { name: "React", icon: reactIcon, strong: true },
        { name: "TypeScript", icon: tsIcon, strong: true },
        { name: "Sass", icon: sassIcon, strong: true },
        { name: "Zustand", icon: zustandIcon, strong: true },
        { name: "Firebase", icon: firebaseIcon, strong: true },
        { name: "Swiper", icon: swiperIcon, strong: true },
        { name: "GSAP", icon: gsapIcon, strong: true },
      ],
    },
    {
      label: "TOOLS",
      items: [
        { name: "Git", icon: gitIcon },
        { name: "GitHub", icon: ghIcon },
        { name: "Vercel", icon: vercelIcon },
        { name: "Figma", icon: figmaIcon },
        { name: "Codex / OpenAI", icon: openaiIcon },
        { name: "Claude", icon: claudeIcon },
        { name: "Notion", icon: notionIcon },
        { name: "Slack", icon: slackIcon },
      ],
    },
    {
      label: "LEARNING",
      items: [
        { name: "Node.js", icon: nodeIcon },
        { name: "Tailwind CSS", icon: twIcon },
        { name: "Photoshop", icon: psIcon },
        { name: "Illustrator", icon: aiIcon },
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
  // 학력
  school: {
    name: "서울종합예술실용학교",
    major: "실용무용전공",
    period: "2017.02 ~ 2019.02",
    status: "졸업",
  },
  achievementsTitle: "주요 활동 및 성과",
  achievements: [
    "2·3차 팀 프로젝트에서 팀장 및 프론트엔드 메인 개발 담당",
    "Figma 기반 UI 설계 및 반응형 웹 퍼블리싱",
    "React 기반 공통 컴포넌트 구성 및 REST API 연동",
    "Zustand 상태 관리 및 Firebase 인증·데이터 연동",
    "Codex·Claude를 활용한 개발 및 코드 리뷰, 오류 개선",
    "GitHub 협업, Vercel 배포 및 README 문서화",
  ],
};
// 자격증
export const certifications = [
  { name: "웹디자인개발기능사 (필기 합격)", date: "2026.01" },
  { name: "GTQ 1급", date: "2025.05" },
  { name: "컴퓨터활용능력 2급", date: "2024.11" },
];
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
            "HTML·CSS·JavaScript 기반 반응형 헤더·상품 목록·캠페인 화면 구현 및 메뉴 탐색 구조 개선",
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
            "로그인·검색·프로필별 찜 목록과 AI 어시스트를 활용한 추천 콘텐츠를 구현한 OTT 리뉴얼",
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
            "3D 키보드 커스터마이징, 고객지원 챗봇 및 테스트 주문 흐름을 구현한 쇼핑몰 리뉴얼",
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
          id: "abib",
          title: "Abib",
          roleLabel: "메인홈 클론 코딩 · 반응형 웹 퍼블리싱",
          cardSummary:
            "HTML·CSS·JavaScript 기반 반응형 메인홈 클론코딩 및 상품 필터링·슬라이드 구현",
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
    { label: "About", href: "#profile" },
    { label: "Project", href: "#project" },
    { label: "Connect", href: "#connect" },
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
  bigText: ["Web Publisher", "& Frontend"],
  copyright: "©2026 LeeJuEun. All Rights Reserved.",
};
