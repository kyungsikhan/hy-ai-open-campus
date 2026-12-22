# HY-AI Open Campus

한양대학교 **AI중심대학사업단(National Center of Excellence in AI)** 지원을 받아 제작된 주제별 AI 교육 영상 오픈 아카이브 웹사이트입니다.

- 별도 빌드 과정이나 백엔드 서버 없이 바로 배포할 수 있는 순수 정적 웹(HTML/CSS/JS) 구조입니다.
- 로그인·시청 기록 기능 없는 오픈 아카이브 형태이며, 유튜브 임베드(`youtube-nocookie.com`)를 사용합니다.

---

## 폴더 구조

```text
hy-ai-open-campus/
├── index.html          # 메인 페이지
├── styles.css          # 한양대 공식 UI 컬러 및 SUIT + Plus Jakarta Sans 타이포그래피
├── app.js              # 프로그램 탐색, YouTube 임베드, URL 해시 라우팅
├── data/
│   └── programs.js     # 프로그램 및 세부 강의 목록·유튜브 URL 관리 파일
├── assets/
│   ├── hylion.png      # 하이리온 (메인 히어로)
│   ├── hynari.png      # 하이나리 (교과 강좌 카드)
│   └── hynari-ax.png   # 선글라스 하이나리 (AX Series 카드)
└── README.md
```

---

## 유튜브 영상 링크 추가 및 수정 방법

`data/programs.js` 파일을 열어 각 강의 항목의 `youtubeUrl`에 유튜브 주소를 입력하면 즉시 반영됩니다.

```js
{
  id: 'ml-1',
  title: 'w1 - Part 1. 머신러닝 개요',
  duration: '24:30',
  youtubeUrl: 'https://www.youtube.com/watch?v=여기에_유튜브_ID'
}
```

- `https://www.youtube.com/watch?v=...`, `https://youtu.be/...`, `https://www.youtube.com/embed/...`, 또는 11자리 영상 ID만 입력해도 자동으로 인식합니다.
- 특정 프로그램이나 강의를 바로 공유할 때는 주소 뒤에 해시를 붙여 공유할 수 있습니다.
  - 프로그램 바로가기: `index.html#program=ml`
  - 특정 강의 바로재생: `index.html#program=ml&video=ml-1`

---

## 로컬 확인 및 배포 방법

1. **로컬 미리보기**: `index.html` 파일을 브라우저(Chrome, Edge 등)로 바로 열면 별도 서버 없이도 동작합니다.
2. **GitHub Pages 배포**:
   - 이 폴더(`hy-ai-open-campus`) 내용을 GitHub 저장소 루트에 업로드합니다.
   - `Settings > Pages > Branch`에서 `main` / `/ (root)`를 선택하면 즉시 배포됩니다.
3. **Vercel / Netlify / 학교 웹서버**:
   - 정적 사이트로 폴더 전체를 그대로 업로드(또는 Drag & Drop)하면 바로 서비스할 수 있습니다.
