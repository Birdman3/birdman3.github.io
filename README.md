# 박성민 · Sungmin Park

밝은 배경, 절제된 색상, 이름·소개·사진 영역과 연구 기록을 중심으로 구성한 개인 포트폴리오입니다. [참고 사이트](https://hrkim1201-sudo.github.io/)의 정보 구조를 참고해 독립적인 HTML/CSS로 구현했습니다.

## 내용 수정

이름, 소개, 소속, 프로젝트와 논문은 `site.json`에서 수정합니다. `portrait`에는 본인 프로필 사진 경로를 넣습니다. 수정 후 Node.js에서 다음 명령을 실행하면 세 페이지가 갱신됩니다. 별도 패키지 설치는 필요하지 않습니다.

```sh
node scripts/build.mjs
node scripts/preview.mjs
```

미리보기 주소: <http://127.0.0.1:4173>. 생성되는 HTML은 파일로 직접 열어도 작동하며, 브라우저 JavaScript 없이 모든 내용을 읽을 수 있습니다.

## GitHub Pages

저장소 이름은 `birdman3.github.io`를 사용합니다. Settings → Pages → Build and deployment에서 **Deploy from a branch**, **main**, **/(root)**를 선택합니다. `.nojekyll`을 포함한 정적 페이지이므로 빌드 의존성과 Actions 비밀 키가 필요하지 않습니다.

## 구성

- `index.html`: 소개, 대표 프로젝트, 공동저자 논문
- `research.html`: SLAM, 자율탐사, Radio Map
- `projects.html`: 논문 서지 정보·DOI, 공개 프로젝트와 문제 해결 기록
- `assets/site.css`: 반응형 디자인과 인쇄 스타일

## 내용 근거

- [GitHub 프로필](https://github.com/Birdman3)과 각 프로젝트 README
- [연구실 구성원](https://sites.google.com/view/nextnav/members): 이름·학부·연구 분야, 공개 프로필 사진
- [자율탐사 및 Radio Map 프로젝트](https://github.com/Birdman3/automatic_driving_with_slam): 프로젝트 설명 및 결과 이미지
- [공동저자 홈페이지의 공개 논문 목록](https://github.com/hrkim1201-sudo/hrkim1201-sudo.github.io/blob/main/_data/publications.yml) 및 [논문 원문 정보](https://koreascience.or.kr/article/JAKO202627436149739.page?lang=en): 논문 서지 정보

학적은 본인이 알려준 ‘4학년 · 졸업유예’를 반영했습니다. 개인별 기여도, 수상 내역 등 확인되지 않은 내용은 추가하지 않았습니다. 내용이 바뀌면 `site.json`에서 수정하고 다시 생성하세요. 사진과 연구 이미지의 권리는 원저작자에게 있습니다.
