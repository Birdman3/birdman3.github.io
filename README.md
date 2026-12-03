# 박성민 · Sungmin Park

밝은 배경, 절제된 색상, 이름·소개·사진 영역과 연구 기록을 중심으로 구성한 개인 포트폴리오입니다. [참고 사이트](https://hrkim1201-sudo.github.io/)의 정보 구조를 참고해 독립적인 HTML/CSS로 구현했습니다.

## 내용 수정

이름, 이메일·ORCID, 소속, 프로젝트와 논문은 `site.json`에서 수정합니다. `portrait`에는 본인 프로필 사진 경로를 넣습니다. 수정 후 Node.js에서 다음 명령을 실행하면 네 페이지가 갱신됩니다. 별도 패키지 설치는 필요하지 않습니다.

```sh
node scripts/build.mjs
node scripts/preview.mjs
```

미리보기 주소: <http://127.0.0.1:4173>. 생성되는 HTML은 파일로 직접 열어도 작동하며, 브라우저 JavaScript 없이 모든 내용을 읽을 수 있습니다.

## GitHub Pages

저장소 이름은 `birdman3.github.io`를 사용합니다. Settings → Pages → Build and deployment에서 **Deploy from a branch**, **main**, **/(root)**를 선택합니다. `.nojekyll`을 포함한 정적 페이지이므로 빌드 의존성과 Actions 비밀 키가 필요하지 않습니다.

## 구성

- `index.html`: 소개와 논문·프로젝트·수상실적의 세 칸 목록 (논문 2편과 저자, 프로젝트 3개, 수상실적 2개)
- `research.html`: SLAM, 자율탐사, Radio Map
- `projects.html`: 공개 프로젝트, 문제 해결 기록, 교내·교외 수상실적
- `publications.html`: Under reviews, International journals, Domestic journals, International proceedings, Domestic proceedings, Patents
- `assets/site.css`: 반응형 디자인과 인쇄 스타일

## 내용 근거

- [GitHub 프로필](https://github.com/Birdman3)과 각 프로젝트 README
- [연구실 구성원](https://sites.google.com/view/nextnav/members): 이름·학부·연구 분야, 공개 프로필 사진
- [자율탐사 및 Radio Map 프로젝트](https://github.com/Birdman3/automatic_driving_with_slam): 프로젝트 설명 및 결과 이미지
- [공동저자 홈페이지의 공개 논문 목록](https://github.com/hrkim1201-sudo/hrkim1201-sudo.github.io/blob/main/_data/publications.yml) 및 [논문 원문 정보](https://koreascience.or.kr/article/JAKO202627436149739.page?lang=en): 논문 서지 정보

학적과 교내 수상실적, 학회 논문의 제목·저자 순서·소속은 본인이 제공한 내용을 반영했습니다. 수상 연도와 교외 수상실적, 학회명·발표 연도·학회 논문 링크는 제공된 자료가 없어 추가하지 않았습니다. About의 논문·프로젝트·수상 목록은 본인이 지정한 문구를 사용합니다. 첫 화면 목록은 `site.json`의 `homeHighlights.items`에서 수정하며 `titleParts`로 제목의 강조 부분을 지정할 수 있습니다. 상세 수상 내역은 `awards`, 학회 논문은 `conferencePublications`에서 수정할 수 있습니다. 내용이 바뀌면 다시 생성하세요. 사진과 연구 이미지의 권리는 원저작자에게 있습니다.

연락처는 `email`과 `orcid`에서 수정합니다. 논문과 학회 발표의 `category`는 `under-reviews`, `international-journals`, `domestic-journals`, `international-proceedings`, `domestic-proceedings` 중 하나를 사용합니다. 특허·발명 항목은 `patents`에서 제목, 확인된 상태, 기술 요약과 특징을 수정합니다. 개인정보와 원본 신고서는 저장소에 포함하지 않습니다. 등록된 항목이 없는 분류는 빈 상태 안내를 표시합니다.
