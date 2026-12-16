# 근육고양이잡화점

SvelteKit으로 만든 정적 매장 안내 사이트입니다.

## 개발 및 빌드

Node.js 24와 npm을 사용합니다. `npm install`로 의존성을 설치한 후 `npm run dev`로 개발 서버를 실행하고, `npm run build`로 `build/`에 정적 파일을 생성합니다.

## 매장 정보

`src/lib/data/stores.js`에서 기준 URL, 공통 매장 정보, 한국어·영어·일본어 문구와 FAQ를 관리합니다. 매장 정보나 리뷰 요약이 바뀌면 갱신하세요.

한국어는 `/`, 영어는 `/en/`, 일본어는 `/ja/`에서 볼 수 있으며, 언어 전환 메뉴와 다국어 사이트맵이 제공됩니다.

## 배포 및 사이트맵

`src/lib/data/stores.js`의 `SITE_URL`을 실제 사이트의 절대 기준 URL로 설정하세요. 현재 값은 `https://cutiefunny.github.io/musclecatmart`입니다. canonical, hreflang, JSON-LD와 사이트맵이 이 상수에서 생성되며, `vite.config.js`도 URL 경로를 읽어 Pages의 `/musclecatmart` 기본 경로를 설정합니다. 커스텀 도메인으로 바꾸면 이 상수 한 곳을 변경하고 `static/robots.txt`, `static/llms.txt`의 공개 URL도 함께 갱신하세요.

GitHub Pages는 저장소 설정의 **Pages → Build and deployment → Source**를 **GitHub Actions**로 설정하면 `main` 브랜치에 푸시할 때 자동 배포됩니다. 실제 배포 주소가 다르면 빌드 전에 위 오리진과 기본 경로를 맞추세요.

Vercel 배포에서는 `vercel.json`이 정적 어댑터의 출력 디렉터리인 `build`를 지정합니다. Vercel 프로젝트 설정의 **Output Directory**도 `build`로 맞추고, **Framework Preset**을 `Other`로 설정하세요. Vercel 로그의 기본 `public` 출력 디렉터리 오류는 설정과 실제 출력 경로가 달라서 발생합니다.

`static/robots.txt`에서 주요 검색·AI 크롤러 접근을 허용하고 사이트맵을 안내합니다. `static/llms.txt`는 브랜드, 매장 및 언어별 페이지를 요약합니다.

`static/og-image.png`를 1200×630 이미지로 추가한 뒤 `src/lib/data/stores.js`의 `OG_IMAGE_ENABLED`를 `true`로 바꾸면 Organization/Store 이미지와 Open Graph/Twitter 이미지가 함께 활성화됩니다. 이 파일은 현재 준비되어 있지 않아 이미지 메타데이터는 빌드 출력에서 생략됩니다.

SvelteKit 3에서는 `svelte.config.js`를 지원하지 않으므로 정적 어댑터 등 설정을 `vite.config.js`의 SvelteKit 플러그인에 전달합니다.
