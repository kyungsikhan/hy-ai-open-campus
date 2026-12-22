/**
 * HY-AI Open Campus — 프로그램 및 세부 강의 데이터
 *
 * [유튜브 영상 추가/수정 방법]
 * 각 강의 항목의 `youtubeUrl`에 유튜브 주소 또는 영상 ID를 입력하세요.
 * - 지원 형식:
 *   1) https://www.youtube.com/watch?v=VIDEO_ID
 *   2) https://youtu.be/VIDEO_ID
 *   3) https://www.youtube.com/embed/VIDEO_ID
 *   4) VIDEO_ID (11자리 ID만 입력해도 동작)
 * - 비워두면("") "영상 준비 중" 안내가 표시됩니다.
 */
window.PROGRAMS_DATA = [
  {
    id: 'ml',
    category: 'course',
    categoryLabel: '교과 강좌',
    year: '2026',
    title: '머신러닝 기초 및 응용',
    subtitle: 'Machine Learning Fundamentals & Applications',
    description:
      '지도·비지도 학습, 분류·회귀 모델, 앙상블 및 신경망 기초까지 주차별 핵심 이론과 응용을 체계적으로 학습합니다.',
    coverGradient: 'linear-gradient(135deg, #072A4B 0%, #0E4A84 65%, #1B64AB 100%)',
    coverTag: 'COURSE 01',
    mascot: 'assets/hynari.png',
    groups: [
      {
        name: 'Week 1',
        videos: [
          { id: 'ml-1', title: 'w1 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-2', title: 'w1 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 2',
        videos: [
          { id: 'ml-3', title: 'w2 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-4', title: 'w2 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 3',
        videos: [
          { id: 'ml-5', title: 'w3 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-6', title: 'w3 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 4',
        videos: [
          { id: 'ml-7', title: 'w4 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-8', title: 'w4 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 5',
        videos: [
          { id: 'ml-9', title: 'w5 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-10', title: 'w5 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 6',
        videos: [
          { id: 'ml-11', title: 'w6 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-12', title: 'w6 - Part 2', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Week 7',
        videos: [
          { id: 'ml-13', title: 'w7 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'ml-14', title: 'w7 - Part 2', duration: '', youtubeUrl: '' }
        ]
      }
    ]
  },
  {
    id: 'hcai',
    category: 'course',
    categoryLabel: '교과 강좌',
    year: '2026',
    title: '인간중심 인공지능',
    subtitle: 'Human-Centered Artificial Intelligence',
    description:
      '인간-AI 상호작용, 설명가능한 AI(XAI), 알고리즘 공정성과 윤리 등 사람 중심의 AI 설계 원칙을 다룹니다.',
    coverGradient: 'linear-gradient(135deg, #0B355E 0%, #115393 60%, #2471BC 100%)',
    coverTag: 'COURSE 02',
    mascot: 'assets/hynari.png',
    groups: [
      {
        name: 'Class #1',
        videos: [
          { id: 'hcai-1', title: 'Class #1 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'hcai-2', title: 'Class #1 - Part 2', duration: '', youtubeUrl: '' },
          { id: 'hcai-3', title: 'Class #1 - Part 3', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Class #2',
        videos: [
          { id: 'hcai-4', title: 'Class #2 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'hcai-5', title: 'Class #2 - Part 2', duration: '', youtubeUrl: '' },
          { id: 'hcai-6', title: 'Class #2 - Part 3', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Class #3',
        videos: [
          { id: 'hcai-7', title: 'Class #3 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'hcai-8', title: 'Class #3 - Part 2', duration: '', youtubeUrl: '' },
          { id: 'hcai-9', title: 'Class #3 - Part 3', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Class #4',
        videos: [
          { id: 'hcai-10', title: 'Class #4 - Part 1', duration: '', youtubeUrl: '' },
          { id: 'hcai-11', title: 'Class #4 - Part 2', duration: '', youtubeUrl: '' },
          { id: 'hcai-12', title: 'Class #4 - Part 3', duration: '', youtubeUrl: '' }
        ]
      }
    ]
  },
  {
    id: 'ax-user',
    category: 'ax',
    categoryLabel: 'AX Series',
    year: '2026',
    title: '[AX Series] User Understanding and Modeling',
    subtitle: '사용자 이해 및 행동 모델링',
    description:
      '사용자 행동 데이터 분석, 개인화 및 사용자 모델링 기법을 중심으로 인간 중심 AX 서비스 설계를 탐구합니다.',
    coverGradient: 'linear-gradient(135deg, #102A43 0%, #0E4A84 70%, #2C5282 100%)',
    coverTag: 'AX SERIES 01',
    mascot: 'assets/hynari-ax.png',
    groups: [
      {
        name: 'Session 1 · User Understanding',
        videos: [
          { id: 'axu-1', title: 'Lecture 1. 사용자 이해와 데이터 기반 인사이트', duration: '', youtubeUrl: '' },
          { id: 'axu-2', title: 'Lecture 2. 사용자 행동 로그와 컨텍스트 분석', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Session 2 · User Modeling',
        videos: [
          { id: 'axu-3', title: 'Lecture 3. AI 기반 사용자 모델링 및 개인화', duration: '', youtubeUrl: '' },
          { id: 'axu-4', title: 'Lecture 4. 사용자 모델 평가와 AX 적용 사례', duration: '', youtubeUrl: '' }
        ]
      }
    ]
  },
  {
    id: 'ax-policy',
    category: 'ax',
    categoryLabel: 'AX Series',
    year: '2026',
    title: '[AX Series] AI Social Impact and Policy',
    subtitle: 'AI의 사회적 영향과 정책',
    description:
      '인공지능 확산에 따른 사회적 변화, 거버넌스, 글로벌 AI 규제 및 책임 있는 AI 정책 방향을 조망합니다.',
    coverGradient: 'linear-gradient(135deg, #1A365D 0%, #0E4A84 65%, #3B5B7C 100%)',
    coverTag: 'AX SERIES 02',
    mascot: 'assets/hynari-ax.png',
    groups: [
      {
        name: 'Session 1 · Social Impact',
        videos: [
          { id: 'axp-1', title: 'Lecture 1. AI 전환과 사회·산업 구조의 변화', duration: '', youtubeUrl: '' },
          { id: 'axp-2', title: 'Lecture 2. 인공지능 신뢰성, 편향성 및 윤리 이슈', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Session 2 · AI Policy & Governance',
        videos: [
          { id: 'axp-3', title: 'Lecture 3. 글로벌 AI 법제 및 거버넌스 동향', duration: '', youtubeUrl: '' },
          { id: 'axp-4', title: 'Lecture 4. 지속가능한 AI 정책과 미래 과제', duration: '', youtubeUrl: '' }
        ]
      }
    ]
  },
  {
    id: 'ax-sensing',
    category: 'ax',
    categoryLabel: 'AX Series',
    year: '2026',
    title: '[AX Series] AI and Data Sensing',
    subtitle: '인공지능과 데이터 센싱',
    description:
      '다양한 센서·멀티모달 환경에서의 데이터 수집, 신호 처리 및 지능형 센싱 AI 응용 기술을 소개합니다.',
    coverGradient: 'linear-gradient(135deg, #092540 0%, #0E4A84 60%, #1F6E8C 100%)',
    coverTag: 'AX SERIES 03',
    mascot: 'assets/hynari-ax.png',
    groups: [
      {
        name: 'Session 1 · Data Sensing Basics',
        videos: [
          { id: 'axs-1', title: 'Lecture 1. 지능형 센싱 시스템과 데이터 파이프라인', duration: '', youtubeUrl: '' },
          { id: 'axs-2', title: 'Lecture 2. 시계열·멀티모달 센서 데이터 전처리', duration: '', youtubeUrl: '' }
        ]
      },
      {
        name: 'Session 2 · AI Sensing Applications',
        videos: [
          { id: 'axs-3', title: 'Lecture 3. 딥러닝 기반 상황 인지 및 패턴 분석', duration: '', youtubeUrl: '' },
          { id: 'axs-4', title: 'Lecture 4. 실환경 AI 센싱 응용 사례', duration: '', youtubeUrl: '' }
        ]
      }
    ]
  }
];
