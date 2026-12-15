# 머슬캣마트

SvelteKit으로 만든 정적 매장 안내 사이트입니다.

## 개발 및 빌드

Node.js 24와 npm을 사용합니다. `npm install`로 의존성을 설치한 후 `npm run dev`로 개발 서버를 실행하고, `npm run build`로 `build/`에 정적 파일을 생성합니다.

## 매장 정보

`src/lib/data/stores.js`의 `stores` 배열에 매장을 추가합니다. 각 항목에는 `name`, `description`, 절대 URL인 `url`을 입력하고, 필요한 경우 `address`를 추가합니다. 매장 카드와 Store JSON-LD가 함께 생성됩니다. 실제 매장 정보를 입력하기 전에는 준비 중인 화면이 표시됩니다.

## 배포 및 사이트맵

빌드 환경 변수 `SITE_URL`을 실제 사이트의 **오리진**으로 설정하세요 (예: `https://example.com`, 경로 제외). 설정하지 않으면 사이트맵은 로컬 미리보기용 `http://localhost:4173`을 사용합니다. 하위 경로에 배포할 경우 `BASE_PATH`에도 `/저장소명`처럼 앞에 슬래시가 있고 끝에 슬래시가 없는 경로를 설정하세요. 사이트맵에 이 경로가 자동으로 추가됩니다.

GitHub Pages는 저장소 설정의 **Pages → Build and deployment → Source**를 **GitHub Actions**로 설정하면 `main` 브랜치에 푸시할 때 자동 배포됩니다. 워크플로는 기본 GitHub Pages 주소와 저장소 경로를 자동으로 설정합니다. 커스텀 도메인을 사용하는 경우 워크플로의 `SITE_URL`을 실제 오리진으로 변경하세요. Vercel 등 루트 경로 배포에서는 `BASE_PATH`를 비워 두세요.

`static/robots.txt`는 모든 크롤러의 접근을 허용합니다. 운영 도메인이 정해지면 해당 파일에 `Sitemap: https://실제도메인/경로/sitemap.xml`을 추가하거나 검색 엔진에 사이트맵을 제출하세요.

SvelteKit 3에서는 `svelte.config.js`를 지원하지 않으므로 정적 어댑터 등 설정을 `vite.config.js`의 SvelteKit 플러그인에 전달합니다.
