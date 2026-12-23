# 차세대융합기술연구원 데이터사이언스랩 (GitHub Pages + Google Sheets)

CMS나 서버 없이 **구글 시트**로 논문·과제·구성원을 관리하는 정적 홈페이지 패키지입니다.

## 1. 구글 시트 만들기 (다른 Google 계정에서 진행)
1. 새 구글 스프레드시트를 만듭니다. (예: `DSLab 홈페이지 DB`)
2. 아래 4개 탭을 정확히 이 이름으로 만듭니다.
   - `News` → `sheet_News.csv` 가져오기
   - `Projects` → `sheet_Projects.csv` 가져오기
   - `People` → `sheet_People.csv` 가져오기
   - `Alumni` → `sheet_Alumni.csv` 가져오기
   - 방법: 각 탭에서 `파일 → 가져오기 → 업로드 → CSV 선택 → 현재 시트 바꾸기`
3. 우측 상단 `공유` → 일반 액세스를 **링크가 있는 모든 사용자 · 뷰어**로 변경합니다.
4. 주소창에서 `/d/` 와 `/edit` 사이의 문자열(**SHEET_ID**)을 복사합니다.

## 2. 홈페이지와 연결하기
`config.js` 파일을 열어 `SHEET_ID` 값을 채웁니다.

```js
window.DSLAB_CONFIG = {
  SHEET_ID: "여기에_복사한_SHEET_ID",
  TABS: {
    news: "News",
    projects: "Projects",
    people: "People",
    alumni: "Alumni"
  }
};
```

## 3. GitHub Pages 배포
1. GitHub에서 새 저장소를 만듭니다. (예: `aict-dslab.github.io` 또는 `dslab-home`)
2. 이 폴더 안의 파일(`index.html`, `config.js`, `hero/`, `news-*.png`, `dslab.png`, `aict-logo.png`, `avatars/`)을 모두 업로드(push)합니다.
3. 저장소 `Settings → Pages` → Source를 `Deploy from a branch` (`main` / `/ (root)`)로 저장합니다.
4. 1~2분 뒤 배포 주소로 접속하면 시트 내용이 자동으로 표시됩니다!

## 4. 이후 콘텐츠 업데이트
- 코드를 건드리지 않고 구글 시트에 행만 추가·수정하면 홈페이지 새로고침 시 바로 반영됩니다.
- 통계 숫자(과제 수·Ongoing/Finished·부처별 집계·구성원 수)도 시트 데이터 기준으로 자동 계산됩니다.
- `news` 탭의 `image` 칸에는 `news-edge.png` 또는 `news-data.png`를 적으면 배경 사진이 들어갑니다.
- `people`/`alumni` 탭의 `img` 칸에는 `avatars/파일명.png` 또는 공개 이미지 URL을 넣을 수 있습니다.

## 5. 히어로 배경 영상 & 로고
- `hero/` 폴더에 반응형 배경 영상(`hero-desktop.webm/.mp4`, `hero-tablet.mp4`, `hero-mobile.webm/.mp4`)과 포스터 이미지(`poster-desktop.webp/.jpg`, `poster-mobile.webp/.jpg`)가 연결되어 있습니다.
- `prefers-reduced-motion: reduce` 설정과 브라우저 데이터 절약 모드(`saveData`)에서는 영상 대신 포스터 이미지만 표시됩니다.
- `dslab.png`는 검은 배경을 투명하게 제거했고, `aict-logo.png`는 기관 공식 로고의 흰 배경을 투명하게 제거해 연락처·푸터에 반영했습니다.
