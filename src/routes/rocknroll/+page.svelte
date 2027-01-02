<script>
	import { resolve } from "$app/paths";
	import { serializeJsonLd, site, stores } from "#lib/data/stores.js";

	const pageTitle = "근육고양이롹앤롤 | 홍대·상수 24시간 무인 음악 굿즈샵";
	const pageDescription =
		"근육고양이롹앤롤(근육고양이 락앤롤)은 서울 마포구 서교동 어울마당로 35 1층, 홍대입구역과 상수역 사이에 있는 24시간 연중무휴 무인 소품샵입니다. 고양이 밴드 콘셉트의 기타 피크, 피크꽂이 키링, 키링, 티셔츠 등 음악·고양이 굿즈를 판매합니다.";
	const canonicalUrl = "https://www.musclecatmart.com/rocknroll/";

	const faqs = [
		{
			question: "근육고양이롹앤롤은 어디에 있나요?",
			answer: "서울특별시 마포구 어울마당로 35 1층(서교동)입니다. 홍대입구역과 상수역 사이 어울마당로에 있습니다.",
		},
		{
			question: "몇 시까지 영업하나요?",
			answer: "24시간 연중무휴 무인매장이라 늦은 밤과 이른 아침에도 방문할 수 있습니다.",
		},
		{
			question: "근육고양이잡화점과 무엇이 다른가요?",
			answer: "잡화점은 고양이와 운동 테마가 중심이고, 롹앤롤은 고양이 밴드와 락 음악 테마로 기타 피크·피크꽂이 같은 음악 굿즈가 강점입니다. 두 매장은 도보 약 2~3분 거리입니다.",
		},
		{
			question: "온라인에서도 살 수 있나요?",
			answer: "네이버 스마트스토어(smartstore.naver.com/musclecat)에서 구매할 수 있습니다.",
		},
	];

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Store",
				"@id": `${canonicalUrl}#store`,
				name: "근육고양이롹앤롤",
				alternateName: ["근육고양이 락앤롤", "근육고양이 록앤롤"],
				url: canonicalUrl,
				telephone: "010-8315-1379",
				address: {
					"@type": "PostalAddress",
					streetAddress: "어울마당로 35 1층",
					addressLocality: "마포구",
					addressRegion: "서울특별시",
					addressCountry: "KR",
				},
				openingHoursSpecification: [
					{
						"@type": "OpeningHoursSpecification",
						dayOfWeek: [
							"Monday",
							"Tuesday",
							"Wednesday",
							"Thursday",
							"Friday",
							"Saturday",
							"Sunday",
						],
						opens: "00:00",
						closes: "23:59",
					},
				],
				sameAs: site.sameAs,
			},
			{
				"@type": "FAQPage",
				"@id": `${canonicalUrl}#faq`,
				mainEntity: faqs.map((faq) => ({
					"@type": "Question",
					name: faq.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: faq.answer,
					},
				})),
			},
		],
	};
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<meta
		name="robots"
		content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
	/>
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content="ko_KR" />
	{@html `<script type="application/ld+json">${serializeJsonLd(jsonLd)}<\/script>`}
</svelte:head>

<div class="site-shell" lang="ko">
	<header class="header wrap">
		<a class="brand" href={resolve("/")} aria-label="근육고양이잡화점 홈">
			<span class="brand-icon" aria-hidden="true">✳</span>
			<span>
				MUSCLECAT<span class="brand-light">MART</span><small>
					근육고양이잡화점
				</small>
			</span>
		</a>
		<nav aria-label="주요 메뉴">
			<a class="nav-link" href={resolve("/info/")}>매장 안내</a>
			<a class="nav-link" href={resolve("/custom/")}>굿즈 주문제작</a>
			<a class="nav-link" href={resolve("/")}>홈</a>
		</nav>
	</header>

	<main class="wrap main-content">
		<section class="hero">
			<h1>근육고양이롹앤롤</h1>
			<p class="lead">
				근육고양이롹앤롤은 서울 마포구 서교동 어울마당로 35 1층에 있는
				24시간 연중무휴 무인 소품샵입니다. 홍대입구역과 상수역 사이에
				있어 홍대·상수 소품샵 투어 코스로 들르기 좋고, 고양이 밴드
				콘셉트로 기타 피크와 피크꽂이 키링 등 음악과 고양이를 주제로 한
				자체 제작 굿즈를 판매합니다.
			</p>
			<p class="alt-names">
				다른 표기로 근육고양이 락앤롤, 근육고양이 록앤롤이라고도
				불립니다.
			</p>
		</section>

		<section class="card" aria-label="매장 정보">
			<h2>매장 정보</h2>
			<dl class="info-list">
				<div class="info-row">
					<dt>주소</dt>
					<dd>서울특별시 마포구 어울마당로 35 1층 (서교동)</dd>
				</div>
				<div class="info-row">
					<dt>영업시간</dt>
					<dd>24시간 영업 · 연중무휴 (무인매장)</dd>
				</div>
				<div class="info-row">
					<dt>전화</dt>
					<dd><a href="tel:010-8315-1379">010-8315-1379</a></dd>
				</div>
				<div class="info-row">
					<dt>판매 상품</dt>
					<dd>
						기타 피크 · 피크꽂이 키링 · 키링 · 봉제인형 키링 ·
						티셔츠 · 에코백 · 파우치 · 엽서 · 스티커 · 컵받침
					</dd>
				</div>
				<div class="info-row">
					<dt>자매 매장</dt>
					<dd>
						근육고양이잡화점, 서울특별시 마포구 독막로15길 19 1층
						(상수동), 도보 약 2~3분
					</dd>
				</div>
				<div class="info-row">
					<dt>온라인</dt>
					<dd>
						<a
							href="https://smartstore.naver.com/musclecat"
							target="_blank"
							rel="noopener noreferrer"
						>
							네이버 스마트스토어 https://smartstore.naver.com/musclecat
						</a>
					</dd>
				</div>
				<div class="info-row">
					<dt>인스타그램</dt>
					<dd>
						<a
							href="https://www.instagram.com/musclecat_mart"
							target="_blank"
							rel="noopener noreferrer"
						>
							@musclecat_mart (https://www.instagram.com/musclecat_mart)
						</a>
					</dd>
				</div>
			</dl>
		</section>

		<section class="card" aria-label="자주 묻는 질문">
			<h2>자주 묻는 질문</h2>
			<div class="faq-list">
				{#each faqs as faq}
					<article class="faq-item">
						<h3>{faq.question}</h3>
						<p>{faq.answer}</p>
					</article>
				{/each}
			</div>
		</section>

		<nav class="bottom-links" aria-label="관련 페이지">
			<ul>
				<li>
					<a href={resolve("/info/")}>
						근육고양이잡화점·롹앤롤 전체 안내: /info/
					</a>
				</li>
				<li>
					<a href={resolve("/custom/")}>굿즈 주문제작: /custom/</a>
				</li>
			</ul>
		</nav>
	</main>

	<footer>
		<div class="wrap footer-inner">
			<strong>MUSCLECATMART <span>✳</span></strong>
			<p>
				근육고양이잡화점 · <span lang="ko">{stores[0].address}</span><br />
				근육고양이롹앤롤 · <span lang="ko">{stores[1].address}</span><br />
				24시간 연중무휴 무인 소품샵 ·
				<a href="tel:010-8315-1379">010-8315-1379</a>
				·
				<a href={`mailto:${site.email}`}>{site.email}</a>
			</p>
			<small>© {new Date().getFullYear()} MUSCLECATMART</small>
		</div>
	</footer>
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	.site-shell {
		min-height: 100vh;
		background: #fafafa;
		color: #18181b;
		font-family:
			"Pretendard",
			-apple-system,
			BlinkMacSystemFont,
			"Segoe UI",
			Roboto,
			sans-serif;
		line-height: 1.65;
	}

	.wrap {
		max-width: 880px;
		margin: 0 auto;
		padding: 0 20px;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 20px;
		padding-bottom: 20px;
		border-bottom: 1px solid #e4e4e7;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		text-decoration: none;
		color: inherit;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.brand-icon {
		font-size: 1.25rem;
	}

	.brand-light {
		font-weight: 400;
	}

	.brand small {
		display: block;
		font-size: 0.75rem;
		font-weight: 500;
		color: #52525b;
	}

	nav {
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
	}

	.nav-link {
		color: #27272a;
		text-decoration: none;
		font-size: 0.9375rem;
		font-weight: 600;
	}

	.nav-link:hover {
		text-decoration: underline;
	}

	.main-content {
		padding-top: 40px;
		padding-bottom: 64px;
		display: grid;
		gap: 28px;
	}

	.hero h1 {
		margin: 0 0 16px;
		font-size: clamp(1.875rem, 4vw, 2.5rem);
		line-height: 1.2;
		letter-spacing: -0.03em;
	}

	.lead {
		margin: 0 0 12px;
		font-size: 1.0625rem;
		color: #27272a;
	}

	.alt-names {
		margin: 0;
		font-size: 0.9375rem;
		color: #52525b;
	}

	.card {
		background: #ffffff;
		border: 1px solid #e4e4e7;
		border-radius: 16px;
		padding: 24px;
	}

	.card h2 {
		margin: 0 0 18px;
		font-size: 1.25rem;
		letter-spacing: -0.02em;
	}

	.info-list {
		margin: 0;
		display: grid;
		gap: 12px;
	}

	.info-row {
		display: grid;
		grid-template-columns: 110px 1fr;
		gap: 12px;
		padding-bottom: 12px;
		border-bottom: 1px solid #f4f4f5;
	}

	.info-row:last-child {
		padding-bottom: 0;
		border-bottom: none;
	}

	.info-row dt {
		font-weight: 700;
		color: #3f3f46;
	}

	.info-row dd {
		margin: 0;
		color: #18181b;
		word-break: keep-all;
	}

	.info-row a,
	.bottom-links a {
		color: #18181b;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.faq-list {
		display: grid;
		gap: 18px;
	}

	.faq-item h3 {
		margin: 0 0 6px;
		font-size: 1.0625rem;
	}

	.faq-item p {
		margin: 0;
		color: #3f3f46;
	}

	.bottom-links ul {
		margin: 0;
		padding-left: 20px;
		display: grid;
		gap: 8px;
	}

	footer {
		border-top: 1px solid #e4e4e7;
		padding: 28px 0 40px;
		background: #ffffff;
	}

	.footer-inner strong {
		display: block;
		margin-bottom: 8px;
		font-size: 0.9375rem;
	}

	.footer-inner p,
	.footer-inner small {
		margin: 0;
		font-size: 0.875rem;
		color: #52525b;
	}

	.footer-inner small {
		display: block;
		margin-top: 10px;
	}

	.footer-inner a {
		color: inherit;
	}

	@media (max-width: 600px) {
		.info-row {
			grid-template-columns: 1fr;
			gap: 4px;
		}
	}
</style>
