<script>
	import { resolve } from "$app/paths";
	import t1 from "#lib/assets/t1.jpg";
	import t2 from "#lib/assets/t2.jpg";
	import t3 from "#lib/assets/t3.jpg";
	import {
		CUSTOM_ORDER_APP_URL,
		CUSTOM_URL,
		createCustomPageJsonLd,
		customFaqs,
		customFeatures,
		customHero,
		customPriceTiers,
		customPricing,
		customPrintOptionNote,
		customShowcases,
		serializeJsonLd,
	} from "#lib/data/custom.js";
	import { site } from "#lib/data/stores.js";

	const pageTitle =
		"홍대 로컬 굿즈 주문제작 — 1장부터 100장까지 소량 맞춤 티셔츠 프린팅 | 근육고양이잡화점";
	const pageDescription =
		"홍대·상수·합정 인근 카페, 소품샵, 밴드·공연장을 위한 1장~100장 소량 맞춤 굿즈 주문제작. 상수·서교 쇼룸에서 원단과 퀄리티를 직접 확인하고 빠르면 당일 제작·직배송까지 가능합니다.";
	const jsonLd = createCustomPageJsonLd();

	const heroSlides = [
		{ src: t1, alt: "근육고양이잡화점 자체 제작 티셔츠 샘플 1" },
		{ src: t2, alt: "근육고양이잡화점 자체 제작 티셔츠 샘플 2" },
		{ src: t3, alt: "근육고양이잡화점 자체 제작 티셔츠 샘플 3" },
	];
	let activeSlide = $state(0);

	function formatPartnerPrice(priceText) {
		const numeric = Number(String(priceText).replace(/[^0-9]/g, ""));
		if (!numeric) return "";
		return `${Math.round(numeric * 0.9).toLocaleString("ko-KR")}원`;
	}

	$effect(() => {
		const timer = setInterval(() => {
			activeSlide = (activeSlide + 1) % heroSlides.length;
		}, 3500);
		return () => clearInterval(timer);
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<meta
		name="robots"
		content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
	/>
	<link rel="canonical" href={CUSTOM_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={CUSTOM_URL} />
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
			<a class="nav-link" href="#features">특장점</a>
			<a class="nav-link" href="#pricing">가격표</a>
			<a class="nav-link" href="#faq">FAQ</a>
			<a class="nav-link" href={resolve("/")}>매장 안내 ↗</a>
		</nav>
	</header>

	<main id="top">
		<section class="hero wrap" aria-labelledby="custom-hero-title">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> {customHero.eyebrow}</p>
				<h1 id="custom-hero-title">
					{customHero.title}<br />
					<em>{customHero.subtitle}</em>
				</h1>
				<p class="hero-description">{customHero.description}</p>
				<div class="hero-actions">
					{#if CUSTOM_ORDER_APP_URL}
						<a
							class="button"
							href={CUSTOM_ORDER_APP_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							{customHero.ctaLabel}
							<span aria-hidden="true">↗</span>
						</a>
						<p class="pending-note">{customHero.ctaDiscountNote}</p>
					{:else}
						<span
							class="button button-disabled"
							aria-disabled="true"
						>
							{customHero.ctaLabel} (준비 중)
						</span>
						<p class="pending-note">
							주문 앱 준비 중 · 전화
							<a href="tel:010-8315-1379">010-8315-1379</a> ·
							이메일
							<a href={`mailto:${site.email}`}>{site.email}</a>로
							먼저 문의해 주세요.
						</p>
					{/if}
				</div>
			</div>
			<div class="hero-card">
				<div class="hero-slider">
					<div
						class="hero-slider-track"
						style={`transform: translateX(-${activeSlide * 100}%);`}
					>
						{#each heroSlides as slide}
							<img src={slide.src} alt={slide.alt} />
						{/each}
					</div>
					<div
						class="hero-slider-dots"
						role="tablist"
						aria-label="제작 사례 이미지"
					>
						{#each heroSlides as _, index}
							<button
								type="button"
								class:active={activeSlide === index}
								aria-label={`슬라이드 ${index + 1}`}
								aria-selected={activeSlide === index}
								onclick={() => (activeSlide = index)}
							></button>
						{/each}
					</div>
				</div>
				<div class="hero-card-caption">
					<strong>홍대·상수·합정 인근 매장 맞춤</strong>
					<span>최소 1장 ~ 최대 100장 · 빠르면 당일 제작</span>
				</div>
			</div>
		</section>

		<div class="ticker" aria-hidden="true">
			<div class="wrap">
				1장부터 100장까지 소량 맞춤 <span>✳</span> 쇼룸 원단·퀄리티
				직접 확인 <span>✳</span>
				빠르면 당일 제작·직배송
			</div>
		</div>

		<section
			class="section wrap"
			id="features"
			aria-labelledby="features-title"
		>
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> WHY MUSCLECAT</p>
					<h2 id="features-title">
						근육고양이잡화점 주문제작의 특장점<span>.</span>
					</h2>
				</div>
				<p>
					홍대·상수·합정 인근 카페, 소품샵, 밴드·공연장을 위한 맞춤
					프린팅
				</p>
			</div>
			<div class="feature-grid">
				{#each customFeatures as feature, index}
					<article class="card">
						<span class="card-num">0{index + 1}</span>
						<h3>{feature.title}</h3>
						<p>{feature.description}</p>
					</article>
				{/each}
			</div>
		</section>

		<section
			class="section wrap"
			id="pricing"
			aria-labelledby="pricing-title"
		>
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> PRICING</p>
					<h2 id="pricing-title">품목별 가격표<span>.</span></h2>
				</div>
				<p>단면 인쇄 기준 · {customPrintOptionNote}</p>
			</div>
			<div class="pricing-card">
				<table class="pricing-table">
					<thead>
						<tr>
							<th scope="col">품목</th>
							<th scope="col">특징</th>
							{#each customPriceTiers as tier}
								<th scope="col">{tier}</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each customPricing as item}
							<tr>
								<td><strong>{item.name}</strong></td>
								<td class="muted">{item.note}</td>
								{#each customPriceTiers as tier}
									{@const discounted = formatPartnerPrice(
										item.priceFormatted[tier],
									)}
									<td class="price">
										{item.priceFormatted[tier]}
										{#if discounted}
											<span class="partner-price">
												거래처 {discounted}
											</span>
										{/if}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>

				<div class="pricing-mobile-list">
					{#each customPricing as item}
						<article class="pricing-mobile-item">
							<div class="pricing-mobile-head">
								<strong>{item.name}</strong>
								<p>{item.note}</p>
							</div>
							<dl class="pricing-mobile-tiers">
								{#each customPriceTiers as tier}
									{@const discounted = formatPartnerPrice(
										item.priceFormatted[tier],
									)}
									<div class="pricing-mobile-tier">
										<dt>{tier}</dt>
										<dd>
											<span class="tier-price">
												{item.priceFormatted[tier]}
											</span>
											{#if discounted}
												<span class="partner-price">
													거래처 {discounted}
												</span>
											{/if}
										</dd>
									</div>
								{/each}
							</dl>
						</article>
					{/each}
				</div>
			</div>
		</section>

		<section
			class="section wrap"
			id="showcase"
			aria-labelledby="showcase-title"
		>
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> SHOWROOM</p>
					<h2 id="showcase-title">
						자체 제작 사례 &amp; 쇼룸<span>.</span>
					</h2>
				</div>
				<p>
					두 매장에서 실제로 판매 중인 자체 디자인 티셔츠로 퀄리티를
					확인하세요
				</p>
			</div>
			<div class="showcase-grid">
				{#each customShowcases as showcase}
					<article class="card">
						<p class="card-area">{showcase.area}</p>
						<h3>{showcase.storeName}</h3>
						<p>{showcase.description}</p>
					</article>
				{/each}
			</div>
		</section>

		<section class="section wrap" id="faq" aria-labelledby="faq-title">
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> FAQ</p>
					<h2 id="faq-title">자주 묻는 질문<span>.</span></h2>
				</div>
			</div>
			<div class="faq-list">
				{#each customFaqs as item}
					<article class="faq-item">
						<h3>{item.question}</h3>
						<p>{item.answer}</p>
					</article>
				{/each}
			</div>
		</section>
	</main>

	<footer class="footer">
		<div class="wrap footer-inner">
			<div>
				<strong>{site.name}</strong>
				<p>홍대·상수·합정 소량 맞춤 굿즈 주문제작 · {site.email}</p>
			</div>
			<a class="footer-link" href={resolve("/")}>
				메인 허브로 돌아가기 ↗
			</a>
		</div>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		background: #fcfaf6;
		color: #362419;
		font-family:
			"Pretendard",
			-apple-system,
			BlinkMacSystemFont,
			"Segoe UI",
			sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.wrap {
		width: min(1120px, calc(100% - 40px));
		margin: 0 auto;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 24px 0;
		gap: 20px;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		text-decoration: none;
		color: #362419;
		font-weight: 900;
		letter-spacing: -0.02em;
	}

	.brand-icon {
		color: #a86434;
		font-size: 20px;
	}

	.brand-light {
		font-weight: 500;
	}

	.brand small {
		display: block;
		font-size: 11px;
		font-weight: 600;
		color: #6b5e55;
		letter-spacing: 0;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 20px;
		flex-wrap: wrap;
	}

	.nav-link {
		text-decoration: none;
		color: #362419;
		font-size: 14px;
		font-weight: 700;
	}

	.nav-link:hover {
		color: #a86434;
	}

	.hero {
		display: grid;
		grid-template-columns: 1.15fr 0.85fr;
		gap: 40px;
		align-items: center;
		padding: 36px 0 64px;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.14em;
		color: #6e4e37;
		margin: 0;
	}

	.eyebrow span {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #a86434;
	}

	.hero h1 {
		font-size: clamp(32px, 4.4vw, 52px);
		line-height: 1.24;
		letter-spacing: -0.05em;
		margin: 20px 0 18px;
	}

	.hero h1 em {
		font-style: normal;
		color: #a86434;
		font-size: clamp(22px, 2.6vw, 32px);
		display: block;
		margin-top: 8px;
	}

	.hero-description {
		font-size: 15px;
		line-height: 1.85;
		color: #6b5e55;
		margin: 0 0 28px;
	}

	.button {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #362419;
		color: #f7f2eb;
		text-decoration: none;
		padding: 14px 24px;
		border-radius: 999px;
		font-size: 14px;
		font-weight: 700;
	}

	.button-disabled {
		background: #85634a;
		cursor: not-allowed;
		opacity: 0.9;
	}

	.pending-note {
		margin: 10px 0 0;
		font-size: 13px;
		color: #7d7066;
	}

	.hero-card {
		background: #efe6d8;
		border-radius: 12px;
		overflow: hidden;
		border: 1px solid #e8dfd4;
	}

	.hero-slider {
		position: relative;
		overflow: hidden;
	}

	.hero-slider-track {
		display: flex;
		transition: transform 0.45s ease;
	}

	.hero-slider-track img {
		flex: 0 0 100%;
		width: 100%;
		height: auto;
		display: block;
		object-fit: cover;
	}

	.hero-slider-dots {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 12px;
		display: flex;
		justify-content: center;
		gap: 8px;
	}

	.hero-slider-dots button {
		width: 8px;
		height: 8px;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.55);
		cursor: pointer;
	}

	.hero-slider-dots button.active {
		background: #a86434;
		transform: scale(1.2);
	}

	.hero-card-caption {
		padding: 16px 20px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		font-size: 13px;
		color: #6b5e55;
	}

	.hero-card-caption strong {
		color: #362419;
		font-size: 14px;
	}

	.ticker {
		background: #362419;
		color: #f7f2eb;
		padding: 16px 0;
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.ticker .wrap {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		flex-wrap: wrap;
	}

	.ticker span {
		color: #d8c5b0;
	}

	.section {
		padding: 72px 0 0;
	}

	.section-heading {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 20px;
		margin-bottom: 28px;
		flex-wrap: wrap;
	}

	.section-heading h2 {
		font-size: clamp(24px, 3vw, 34px);
		margin: 10px 0 0;
		letter-spacing: -0.04em;
	}

	.section-heading h2 span {
		color: #a86434;
	}

	.section-heading p {
		margin: 0;
		color: #6b5e55;
		font-size: 14px;
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}

	.showcase-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20px;
	}

	.card {
		background: #ffffff;
		border: 1px solid #e8dfd4;
		border-radius: 12px;
		padding: 28px;
	}

	.card-num {
		display: inline-block;
		font-size: 12px;
		font-weight: 800;
		color: #a86434;
		margin-bottom: 10px;
	}

	.card-area {
		margin: 0 0 8px;
		font-size: 12px;
		font-weight: 700;
		color: #85634a;
	}

	.card h3 {
		margin: 0 0 10px;
		font-size: 18px;
	}

	.card p {
		margin: 0;
		font-size: 14px;
		line-height: 1.75;
		color: #6b5e55;
	}

	.pricing-card {
		background: #ffffff;
		border: 1px solid #e8dfd4;
		border-radius: 12px;
		padding: 24px;
		overflow-x: auto;
	}

	.pricing-table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
	}

	.pricing-table th,
	.pricing-table td {
		padding: 14px 12px;
		border-bottom: 1px solid #e8dfd4;
		font-size: 14px;
	}

	.pricing-table th {
		color: #6e4e37;
		font-size: 12px;
		font-weight: 800;
	}

	.pricing-table .muted {
		color: #6b5e55;
	}

	.pricing-table .price {
		font-weight: 800;
		color: #a86434;
		white-space: nowrap;
	}
	.pricing-table .partner-price {
		display: block;
		margin-top: 2px;
		font-size: 12px;
		font-weight: 600;
		color: #6e4e37;
	}

	.pricing-mobile-list {
		display: none;
	}

	.pricing-footnote {
		margin: 14px 0 0;
		font-size: 13px;
		color: #7d7066;
	}

	.faq-list {
		display: grid;
		gap: 14px;
		padding-bottom: 72px;
	}

	.faq-item {
		background: #ffffff;
		border: 1px solid #e8dfd4;
		border-radius: 12px;
		padding: 22px 24px;
	}

	.faq-item h3 {
		margin: 0 0 8px;
		font-size: 16px;
	}

	.faq-item p {
		margin: 0;
		font-size: 14px;
		line-height: 1.75;
		color: #6b5e55;
	}

	.footer {
		background: #362419;
		color: #f7f2eb;
		padding: 36px 0;
	}

	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		flex-wrap: wrap;
	}

	.footer p {
		margin: 6px 0 0;
		font-size: 13px;
		color: #d8c5b0;
	}

	.footer-link {
		color: #f7f2eb;
		text-decoration: none;
		font-size: 14px;
		font-weight: 700;
	}

	@media (max-width: 780px) {
		.site-shell {
			word-break: keep-all;
		}

		.wrap {
			width: calc(100% - 32px);
		}

		.header {
			flex-direction: column;
			align-items: flex-start;
			padding: 16px 0;
			gap: 12px;
		}

		nav {
			width: 100%;
			gap: 10px 16px;
			padding-top: 8px;
			border-top: 1px solid #e8dfd4;
		}

		.nav-link {
			font-size: 13px;
		}

		.hero {
			grid-template-columns: 1fr;
			gap: 24px;
			padding: 20px 0 40px;
		}

		.hero h1 {
			font-size: 28px;
			margin: 14px 0 12px;
		}

		.hero h1 em {
			font-size: 19px;
			margin-top: 6px;
		}

		.hero-description {
			font-size: 14px;
			line-height: 1.75;
			margin-bottom: 20px;
		}

		.button {
			width: 100%;
			justify-content: center;
			box-sizing: border-box;
			padding: 14px 18px;
		}

		.pending-note {
			font-size: 12px;
			line-height: 1.5;
		}

		.ticker {
			padding: 12px 0;
			font-size: 11px;
		}

		.ticker .wrap {
			justify-content: center;
			text-align: center;
			gap: 6px 10px;
		}

		.section {
			padding: 48px 0 0;
		}

		.section-heading {
			margin-bottom: 20px;
			gap: 8px;
		}

		.section-heading h2 {
			font-size: 24px;
		}

		.feature-grid,
		.showcase-grid {
			grid-template-columns: 1fr;
			gap: 14px;
		}

		.card {
			padding: 20px;
		}

		.pricing-card {
			padding: 16px;
			overflow-x: visible;
		}

		.pricing-table {
			display: none;
		}

		.pricing-mobile-list {
			display: grid;
			gap: 14px;
		}

		.pricing-mobile-item {
			background: #fcfaf6;
			border: 1px solid #e8dfd4;
			border-radius: 10px;
			padding: 16px;
		}

		.pricing-mobile-head strong {
			display: block;
			font-size: 16px;
			color: #362419;
		}

		.pricing-mobile-head p {
			margin: 4px 0 12px;
			font-size: 13px;
			line-height: 1.5;
			color: #6b5e55;
		}

		.pricing-mobile-tiers {
			margin: 0;
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 8px;
			padding-top: 12px;
			border-top: 1px solid #e8dfd4;
		}

		.pricing-mobile-tier {
			background: #ffffff;
			border: 1px solid #e8dfd4;
			border-radius: 8px;
			padding: 10px 8px;
			text-align: center;
		}

		.pricing-mobile-tier dt {
			font-size: 11px;
			font-weight: 800;
			color: #6e4e37;
			margin-bottom: 4px;
		}

		.pricing-mobile-tier dd {
			margin: 0;
		}

		.pricing-mobile-tier .tier-price {
			display: block;
			font-size: 13px;
			font-weight: 800;
			color: #a86434;
		}

		.pricing-mobile-tier .partner-price {
			display: block;
			margin-top: 3px;
			font-size: 11px;
			font-weight: 600;
			color: #6e4e37;
		}

		.faq-list {
			gap: 12px;
			padding-bottom: 48px;
		}

		.faq-item {
			padding: 18px;
		}

		.faq-item h3 {
			font-size: 15px;
		}

		.footer {
			padding: 28px 0;
		}
	}
</style>
