export const profile = {
  name: "홍성학",
  nameEn: "Hong Seunghak",
  title: "Server Developer / Backend / Platform",
  years: "6년+",
  phone: "010-9021-9312",
  email: "amirer21@gmail.com",
  github: "https://github.com/amirer21",
  blog: "https://amirer21.github.io",
  notionBlog: "https://miro-next-notion-blog.vercel.app",
};

export const summary =
  "다양한 도메인에서 Java/Spring 및 Python/Django 기반 서버 시스템을 설계·구현·운영한 백엔드 개발자입니다. 복잡한 비즈니스 요구사항을 도메인 중심으로 추상화하고, 확장 가능한 구조로 구현하는 데 강점이 있습니다. 플러그인 아키텍처 기반 다중 시스템 연동, 실시간 이벤트 처리 파이프라인, CI/CD 기반 운영 자동화 경험을 보유하고 있습니다.";

export const competencies = [
  "도메인 요구사항의 객체 지향적 추상화 및 확장 가능한 서버 시스템 설계",
  "고가용성/장애 내성을 고려한 백엔드 서비스 구조 설계 및 운영 안정화",
  "플러그인 아키텍처 기반 멀티 시스템 연동 및 공통 실행 엔진 표준화",
  "실시간 이벤트 수집/처리 파이프라인 설계",
  "Java/Spring / Python/Django / NestJS 기반 API 서버 설계 및 구현",
  "대용량 데이터 처리 최적화 및 레거시 시스템 리팩토링/성능 개선",
  "Docker + Jenkins/GitLab CI/CD 기반 배포 자동화 및 운영 파이프라인 구축",
  "외부 시스템 연동(디바이스 에이전트/블록체인/보안 에이전트) 및 상태 정합성 보장",
];

export type TechCategory = {
  category: string;
  items: string[];
};

export const techStack: TechCategory[] = [
  { category: "Language", items: ["Java", "Python", "Kotlin", "TypeScript", "JavaScript"] },
  { category: "Framework", items: ["Spring / Spring Boot", "Django", "NestJS", "Angular"] },
  { category: "DB / Storage", items: ["MySQL", "PostgreSQL", "Redis", "MongoDB"] },
  { category: "Infra / DevOps", items: ["Docker", "Jenkins", "GitLab CI/CD", "Linux", "AWS EC2"] },
  { category: "Integration", items: ["REST API", "Socket.IO", "ADB / SSH", "디바이스 에이전트 연동"] },
];

export type Project = {
  title: string;
  company: string;
  period: string;
  tech: string[];
  description: string;
  highlights: string[];
  results: string[];
};

export const projects: Project[] = [
  {
    title: "플러그인 아키텍처 기반 멀티 디바이스 통합 실행 플랫폼",
    company: "㈜이벌브소프트 / LG전자 CTO SE팀",
    period: "2023.03 – 현재",
    tech: ["Python", "Django", "Docker", "Jenkins", "GitLab CI/CD", "Angular"],
    description:
      "이기종 디바이스(Android/iOS/Windows/가전) 제어를 단일 API 인터페이스로 추상화. 각 디바이스 에이전트를 플러그인 모듈로 분리하여 개방-폐쇄 원칙 기반 확장 구조 설계.",
    highlights: [
      "공통 실행 스크립트 문법 및 통합 실행 엔진 설계",
      "Docker 컨테이너 기반 실행 환경 표준화로 환경 차이 제거",
      "Jenkins/GitLab CI/CD 연계 End-to-End 자동화 달성",
    ],
    results: [
      "실행 성공률 30%↑",
      "처리 시간 40–60%↓",
      "신규 작업 정의 시간 50%↓",
    ],
  },
  {
    title: "실시간 이벤트 수집/분석 서버 플랫폼 (보안 시스템)",
    company: "㈜한국아이티평가원 / 정부과제 R&D",
    period: "2019.04 – 2021.08",
    tech: ["Node.js", "Socket.IO", "Android", "Python"],
    description:
      "모바일 에이전트 → 실시간 이벤트 수집 서버 → 위험 탐지 로직 → 관리자 대시보드까지 이어지는 이벤트 기반 플랫폼 설계.",
    highlights: [
      "Socket.IO 기반 양방향 실시간 스트리밍 처리",
      "Android 모바일 보안 에이전트 개발",
      "관리자용 보안 모니터링 대시보드 구축",
    ],
    results: [
      "End-to-End 실시간 보안 플랫폼 구축 완료",
      "정부 R&D 과제 목표 달성",
    ],
  },
  {
    title: "Java/Spring 기반 기업 신용평가 플랫폼 — 성능 개선 및 리팩토링",
    company: "비브이에스㈜ / 한국기업평가",
    period: "2022.07 – 2023.02",
    tech: ["Java", "Spring Boot", "MySQL"],
    description:
      "비즈니스 로직을 도메인 단위로 분리하여 사이드 이펙트 없는 기능 확장 구조 정비. 대용량 금융 데이터 조회 쿼리 최적화.",
    highlights: [
      "도메인 단위 비즈니스 로직 분리",
      "대용량 금융 데이터 조회 쿼리 최적화",
      "레거시 코드 구조 리팩토링",
    ],
    results: [
      "데이터 조회 응답 성능 개선",
      "반복 장애 감소",
      "신규 기능 개발 속도 향상",
    ],
  },
  {
    title: "블록체인-게임 간 브릿지 API 서버 — 외부 시스템 연동 및 상태 정합성 보장",
    company: "㈜알피지리퍼블릭",
    period: "2022.03 – 2022.07",
    tech: ["NestJS", "TypeScript", "AWS EC2"],
    description:
      "외부 블록체인 노드와 내부 게임 DB 사이의 상태 정합성 보장을 위한 브릿지 레이어 설계. 트랜잭션 실패 시 보정 로직 구현.",
    highlights: [
      "NFT/Token 거래 로직 및 트랜잭션 상태 관리 구현",
      "트랜잭션 실패 시 DB 상태 롤백/보정 정합성 보장 로직",
      "AWS EC2 기반 운영 환경 구성 및 배포",
    ],
    results: [
      "게임 DB ↔ 블록체인 상태 정합성 보장",
      "비동기 트랜잭션 상태 추적 구조 완성",
    ],
  },
];
