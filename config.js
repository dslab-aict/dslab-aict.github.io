// Google Sheets 연동 설정
// 1. 구글 시트 주소: https://docs.google.com/spreadsheets/d/여기가_SHEET_ID/edit
// 2. 공유 설정: "링크가 있는 모든 사용자 - 뷰어"
// 3. 아래 SHEET_ID에 붙여넣으면 사이트가 열릴 때마다 시트 데이터를 자동으로 불러옵니다.
//    (비워 두면 index.html 안의 기본 데이터를 보여 줍니다.)

window.DSLAB_CONFIG = {
  SHEET_ID: "1rRlteF_eyDzquXUSh2jfiXMkhcPFhRC7CoCN-SVS_qQ",
  TABS: {
    news: "News",
    projects: "Projects",
    people: "People",
    alumni: "Alumni"
  }
};
