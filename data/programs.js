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
 * - 슬라이드 동기화 데이터는 `data/slides-sync.js`에 강의 `id`별로 자동 연결됩니다.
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
        name: '1주차 · 파이썬 기초',
        videos: [
          { id: 'ml-1', title: '파이썬 기초 문법과 핵심 개념 (Python Basics)', duration: '36:20', youtubeUrl: '' },
          { id: 'ml-2', title: '파이썬 자료구조와 컴프리헨션', duration: '42:51', youtubeUrl: '' }
        ]
      },
      {
        name: '2주차 · 기초통계와 머신러닝 입문',
        videos: [
          { id: 'ml-3', title: '머신러닝을 위한 기초통계 (Basic Statistics)', duration: '63:42', youtubeUrl: '' },
          { id: 'ml-4', title: '머신러닝과 딥러닝 입문 (Introduction to ML & DL)', duration: '37:23', youtubeUrl: '' }
        ]
      },
      {
        name: '3주차 · 선형 분류기',
        videos: [
          { id: 'ml-5', title: '선형 분류기의 원리 (Linear Classifier)', duration: '29:43', youtubeUrl: '' },
          { id: 'ml-6', title: '손실 함수와 다중 클래스 SVM (Multiclass SVM Loss)', duration: '29:20', youtubeUrl: '' }
        ]
      },
      {
        name: '4주차 · 신경망 기초',
        videos: [
          { id: 'ml-7', title: '인공신경망의 구조와 원리 (Neural Networks I)', duration: '23:19', youtubeUrl: '' },
          { id: 'ml-8', title: '다층 신경망의 계층 구조와 편향 (Neural Networks II)', duration: '31:27', youtubeUrl: '' }
        ]
      },
      {
        name: '5주차 · 최적화와 역전파',
        videos: [
          { id: 'ml-9', title: '손실 최소화와 최적화 이론 (Optimization)', duration: '42:00', youtubeUrl: '' },
          { id: 'ml-10', title: '미니배치 경사하강법과 역전파 (Backpropagation)', duration: '48:43', youtubeUrl: '' }
        ]
      },
      {
        name: '6주차 · 지도학습',
        videos: [
          { id: 'ml-11', title: '지도학습의 개념과 주요 모델 (Supervised Learning)', duration: '28:14', youtubeUrl: '' },
          { id: 'ml-12', title: '서포트 벡터 머신과 결정 경계 (Support Vector Machine)', duration: '38:59', youtubeUrl: '' }
        ]
      },
      {
        name: '7주차 · 비지도학습과 모델 평가',
        videos: [
          { id: 'ml-13', title: '비지도학습과 군집 분석 (Unsupervised Learning)', duration: '31:54', youtubeUrl: '' },
          { id: 'ml-14', title: '밀도 기반 클러스터링(DBSCAN)과 모델 평가 (Model Evaluation)', duration: '33:24', youtubeUrl: '' }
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
        name: '1강 · 인간중심 AI와 지능형 시스템',
        videos: [
          { id: 'hcai-1', title: '강의 소개 및 오리엔테이션 (Class Introduction)', duration: '47:12', youtubeUrl: '' },
          { id: 'hcai-2', title: '인공지능과 인간-컴퓨터 상호작용 (AI and HCI)', duration: '51:07', youtubeUrl: '' },
          { id: 'hcai-3', title: '지능형 시스템의 이해 (Intelligence Systems)', duration: '48:25', youtubeUrl: '' }
        ]
      },
      {
        name: '2강 · 사용자 모델링과 데이터 전처리',
        videos: [
          { id: 'hcai-4', title: '사용자 특성화와 로그 모델링 (User Characterization & Modeling)', duration: '49:29', youtubeUrl: '' },
          { id: 'hcai-5', title: '추천 시스템과 사용자 모델링 사례', duration: '50:31', youtubeUrl: '' },
          { id: 'hcai-6', title: '데이터 전처리와 불균형 처리 기법 (Preprocessing Techniques)', duration: '54:46', youtubeUrl: '' }
        ]
      },
      {
        name: '3강 · 사용자 참여도와 상황 인지',
        videos: [
          { id: 'hcai-7', title: '사용자 참여도의 이해 (User Engagement)', duration: '52:21', youtubeUrl: '' },
          { id: 'hcai-8', title: '기술과 사용자의 연결 구조 (Technology and User Connection)', duration: '48:07', youtubeUrl: '' },
          { id: 'hcai-9', title: '신호 기반 상황 인지 (Context-Awareness from Signals)', duration: '54:04', youtubeUrl: '' }
        ]
      },
      {
        name: '4강 · AI 윤리, 편향과 사회적 영향',
        videos: [
          { id: 'hcai-10', title: '다양한 관점에서의 데이터와 AI', duration: '52:56', youtubeUrl: '' },
          { id: 'hcai-11', title: 'AI 편향 사례 분석 — 젠더 편향 (Gender Bias)', duration: '48:39', youtubeUrl: '' },
          { id: 'hcai-12', title: 'AGI의 사회적 위험과 종합 토론', duration: '45:05', youtubeUrl: '' }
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
        name: '2026 International Conference Talks',
        videos: [
          { id: 'axu-141', title: '사회심리학 이론 기반 LLM 개인화 프레임워크 (AAAI 2026)', duration: '10:11', youtubeUrl: 'https://www.youtube.com/watch?v=wM15UKt2uhk' },
          { id: 'axu-147', title: 'LLM 모호성 조절을 통한 디자인 프로세스 지원 (CHI 2026)', duration: '09:43', youtubeUrl: 'https://www.youtube.com/watch?v=ZDqVaju6xSA' },
          { id: 'axu-148', title: 'LLM 기반 맥락 인식 개인화 경로 탐색 (CHI 2026 LBW)', duration: '04:56', youtubeUrl: 'https://www.youtube.com/watch?v=NMDJnDVge6I' },
          { id: 'axu-152', title: '사용자 행동 단서 기반 가치 추론 및 개인화 (CIKM 2026)', duration: '07:27', youtubeUrl: 'https://www.youtube.com/watch?v=HxXEswDsL2o' }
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
        name: '2026 International Conference Talks',
        videos: [
          { id: 'axp-145', title: 'LLM의 기만적 설득 전략 분류 및 대규모 실증 연구 (CHI 2026)', duration: '09:50', youtubeUrl: 'https://www.youtube.com/watch?v=VvZ3XxssMj0' },
          { id: 'axp-146', title: 'LLM을 활용한 공공 설문 데이터 통계 분석 자동화 (CHI 2026)', duration: '09:46', youtubeUrl: 'https://www.youtube.com/watch?v=4Nm0v1hqwzI' },
          { id: 'axp-151', title: 'LLM 기반 인간 시뮬레이션의 윤리적 가치 불일치 분석 (CIKM 2026)', duration: '08:56', youtubeUrl: 'https://www.youtube.com/watch?v=0u2e0iaCPak' },
          { id: 'axp-153', title: '정책 지식그래프와 변화이론 기반 정책 영향 시뮬레이션 (EMNLP 2026)', duration: '07:24', youtubeUrl: 'https://www.youtube.com/watch?v=SNLBRmvOqd8' }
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
        name: '2026 International Conference Talks',
        videos: [
          { id: 'axs-150', title: '인지행동 이론 기반 VR 사회불안 예측 멀티 LLM 프레임워크 (UbiComp 2026)', duration: '06:56', youtubeUrl: 'https://www.youtube.com/watch?v=XbH2cvIr4xs' }
        ]
      }
    ]
  }
];
