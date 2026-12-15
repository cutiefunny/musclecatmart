# 머슬캣마트

SvelteKit으로 만든 정적 매장 안내 사이트입니다.

## 개발 및 빌드

Node.js 24와 npm을 사용합니다. `npm install`로 의존성을 설치한 후 `npm run dev`로 개발 서버를 실행하고, `npm run build`로 `build/`에 정적 파일을 생성합니다.

## 매장 정보

`src/lib/data/stores.js`에서 공통 매장 정보와 `locales`의 한국어·영어·일본어 문구 및 FAQ를 관리합니다. 매장이나 평점이 바뀌면 각 언어의 문구와 함께 갱신하세요.

한국어는 `/`, 영어는 `/en/`, 일본어는 `/ja/`에서 볼 수 있으며, 언어 전환 메뉴와 다국어 사이트맵이 제공됩니다.

## 배포 및 사이트맵

`src/lib/data/stores.js`의 `SITE_URL`을 실제 사이트의 **오리진**으로 설정하세요 (경로 제외). 현재 값은 첨부 데이터의 `https://musclecat.work`입니다. `vite.config.js`는 프로덕션 빌드 시 `/musclecatmart` 기본 경로를 사용하므로, 루트 도메인 등 다른 경로에 배포한다면 실제 배포 경로에 맞게 수정해야 합니다. 메타데이터와 사이트맵에 기본 경로가 추가됩니다.

GitHub Pages는 저장소 설정의 **Pages → Build and deployment → Source**를 **GitHub Actions**로 설정하면 `main` 브랜치에 푸시할 때 자동 배포됩니다. 실제 배포 주소가 다르면 빌드 전에 위 오리진과 기본 경로를 맞추세요.

`static/robots.txt`는 모든 크롤러의 접근을 허용합니다. 운영 도메인이 정해지면 해당 파일에 `Sitemap: https://실제도메인/경로/sitemap.xml`을 추가하거나 검색 엔진에 사이트맵을 제출하세요.

SvelteKit 3에서는 `svelte.config.js`를 지원하지 않으므로 정적 어댑터 등 설정을 `vite.config.js`의 SvelteKit 플러그인에 전달합니다.
