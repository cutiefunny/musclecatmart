<script>
	import { resolve } from "$app/paths";
	import martImage from "#lib/assets/mart.png";
	import {
		SITE_URL,
		OG_IMAGE_ENABLED,
		OG_IMAGE_URL,
		site,
		stores,
		locales,
		localeList,
		createPageJsonLd,
		serializeJsonLd,
	} from "#lib/data/stores.js";

	let { locale = locales.ko } = $props();
	const ui = $derived(locale.ui);
	const canonical = $derived(`${SITE_URL}${locale.path}`);
	const jsonLd = $derived(createPageJsonLd(locale));

	function pageUrl(target) {
		return `${SITE_URL}${target.path}`;
	}

	$effect(() => {
		document.documentElement.lang = locale.lang;
	});
</script>

<svelte:head>
	<title>{locale.title}</title>
	<meta name="description" content={locale.description} />
	<meta
		name="robots"
		content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
	/>
	<link rel="canonical" href={canonical} />
	{#each localeList as alternate}
		<link
			rel="alternate"
			hreflang={alternate.hreflang}
			href={pageUrl(alternate)}
		/>
	{/each}
	<link rel="alternate" hreflang="x-default" href={pageUrl(locales.ko)} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={locale.title} />
	<meta property="og:description" content={locale.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={locale.ogLocale} />
	{#if OG_IMAGE_ENABLED}
		<meta property="og:image" content={OG_IMAGE_URL} />
		<meta name="twitter:image" content={OG_IMAGE_URL} />
	{/if}
	{#each localeList.filter((item) => item.lang !== locale.lang) as alternate}
		<meta property="og:locale:alternate" content={alternate.ogLocale} />
	{/each}
	<meta
		name="twitter:card"
		content={OG_IMAGE_ENABLED ? "summary_large_image" : "summary"}
	/>
	{@html `<script type="application/ld+json">${serializeJsonLd(jsonLd)}<\/script>`}
</svelte:head>

<div class="site-shell" lang={locale.lang}>
	<header class="header wrap">
		<a class="brand" href="#top" aria-label={ui.home}>
			<span class="brand-icon" aria-hidden="true">✳</span>
			<span>
				MUSCLECAT<span class="brand-light">MART</span><small>
					근육고양이잡화점
				</small>
			</span>
		</a>
		<nav
			aria-label={locale.lang === "ko"
				? "주요 메뉴"
				: locale.lang === "ja"
					? "メインメニュー"
					: "Main menu"}
		>
			<a class="nav-link" href="#stores">
				{ui.navStores} <span aria-hidden="true">↗</span>
			</a>
			<a class="nav-link" href="#faq">{ui.navFaq}</a>
			<span class="lang-switch">
				{#each localeList as alternate}
					<a
						href={resolve(alternate.path)}
						hreflang={alternate.hreflang}
						lang={alternate.lang}
						aria-current={alternate.lang === locale.lang
							? "page"
							: undefined}
						class:active={alternate.lang === locale.lang}
					>
						{alternate.label}
					</a>
				{/each}
			</span>
		</nav>
	</header>

	<main id="top">
		<section class="hero wrap" aria-labelledby="hero-title">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> {ui.heroEyebrow}</p>
				<h1 id="hero-title">
					<span class="hero-title-main">{ui.heroTitle[0]}</span><br
					/><em>
						{ui.heroTitle[1]}
					</em>
				</h1>
				<p class="hero-description">{ui.heroDescription}</p>
				<div class="hero-actions">
					<a class="button" href="#stores">
						{ui.heroButton} <span aria-hidden="true">↗</span>
					</a>
					<a
						class="button button-secondary"
						href="https://smartstore.naver.com/musclecat"
						target="_blank"
						rel="noopener noreferrer"
					>
						{locale.lang === "ko"
							? "스마트스토어"
							: locale.lang === "ja"
								? "スマートストア"
								: "Smart Store"}
						<span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
			<div class="hero-art" aria-hidden="true">
				<img src={martImage} alt="" />
			</div>
		</section>

		<div class="ticker" aria-hidden="true">
			<div class="wrap">
				{ui.ticker[0]} <span>✳</span>
				{ui.ticker[1]} <span>✳</span>
				{ui.ticker[2]}
			</div>
		</div>

		<section class="stores wrap" id="stores" aria-labelledby="stores-title">
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> EXPLORE THE MART</p>
					<h2 id="stores-title">{ui.storesTitle}<span>.</span></h2>
				</div>
				<p>{ui.storesIntro}</p>
			</div>
			<div class="store-grid">
				{#each stores as store}
					{@const text = locale.stores[store.id]}
					<article class="store-card" id={store.id}>
						<span class="card-icon" aria-hidden="true">✳</span>
						<p class="card-area">{text.area}</p>
						<h3>{text.displayName}</h3>
						<p class="card-tagline">{text.tagline}</p>
						<p>{text.description}</p>
						<dl class="card-facts">
							<div>
								<dt>{ui.address}</dt>
								<dd>
									<address lang="ko">{store.address}</address>
								</dd>
							</div>
							<div>
								<dt>{ui.hours}</dt>
								<dd>
									{text.hours}<br /><small>
										{text.hoursNote}
									</small>
								</dd>
							</div>
							<div>
								<dt>{ui.phone}</dt>
								<dd>
									<a href={`tel:${store.telephone}`}>
										{store.telephone}
									</a>
								</dd>
							</div>
							<div>
								<dt>{ui.rating}</dt>
								<dd>{ui.naverText(store)}</dd>
							</div>
						</dl>
						<ul class="chips" aria-label={ui.reviewKeywordsLabel}>
							{#each text.reviewKeywords as keyword}<li>
									{keyword}
								</li>{/each}
						</ul>
						<p class="card-products">
							<strong>{ui.products}</strong>
							{text.products.join(" · ")}
						</p>
						<ul class="card-links">
							<li>
								<a
									href={store.links.googleMaps}
									target="_blank"
									rel="noopener"
								>
									{ui.links.googleMaps}
								</a>
							</li>
							<li>
								<a
									href={store.links.naverMap}
									target="_blank"
									rel="noopener"
								>
									{ui.links.naverMap}
								</a>
							</li>
							<li>
								<a
									href={store.links.onlineStore}
									target="_blank"
									rel="noopener"
								>
									{ui.links.onlineStore}
								</a>
							</li>
							<li>
								<a
									href={store.links.instagram}
									target="_blank"
									rel="noopener"
								>
									{ui.links.instagram}
								</a>
							</li>
							{#if store.id === "musclecat-rocknroll"}
								<li>
									<a href={resolve("/rocknroll/")}>
										근육고양이롹앤롤 상세 안내
									</a>
								</li>
							{/if}
						</ul>
					</article>
				{/each}
			</div>
		</section>

		<section class="faq wrap" id="faq" aria-labelledby="faq-title">
			<div class="section-heading">
				<div>
					<p class="eyebrow"><span></span> FAQ</p>
					<h2 id="faq-title">{ui.faqTitle}<span>.</span></h2>
				</div>
			</div>
			{#each locale.faqs as faq}
				<details>
					<summary>{faq.question}</summary>
					<p>{faq.answer}</p>
				</details>
			{/each}
		</section>
	</main>

	<footer>
		<div class="wrap footer-inner">
			<strong>MUSCLECATMART <span>✳</span></strong>
			<p>
				{locale.stores["musclecat-japhwajeom"].displayName} ·
				<span lang="ko">{stores[0].address}</span><br />
				{locale.stores["musclecat-rocknroll"].displayName} ·
				<span lang="ko">{stores[1].address}</span><br />
				{ui.footerNote} ·
				<a href={`tel:${stores[0].telephone}`}>{stores[0].telephone}</a>
				·
				<a href={`mailto:${site.email}`}>{site.email}</a>
				·
				<a href="https://www.youtube.com/@musclecat_mart">유튜브</a>
			</p>
			<small>© {new Date().getFullYear()} MUSCLECATMART</small>
		</div>
	</footer>
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}
	:global(html) {
		scroll-behavior: smooth;
	}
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
		word-break: keep-all;
	}
	:global(a) {
		color: inherit;
		text-decoration: none;
	}
	:global(a:focus-visible) {
		outline: 3px solid #a86434;
		outline-offset: 5px;
	}
	.wrap {
		width: min(1120px, calc(100% - 64px));
		margin: auto;
	}
	.header {
		min-height: 92px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
		padding: 16px 0;
	}
	.brand {
		display: flex;
		gap: 10px;
		align-items: center;
		font-size: 15px;
		font-weight: 900;
		letter-spacing: -0.7px;
		line-height: 1;
	}
	.brand-icon {
		font-size: 35px;
	}
	.brand-light {
		font-weight: 500;
	}
	.brand small {
		display: block;
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 0.1em;
		margin-top: 5px;
	}
	nav {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 4px;
	}
	.nav-link {
		font-size: 13px;
		font-weight: 700;
		margin-left: 24px;
	}
	.nav-link span {
		margin-left: 10px;
	}
	.lang-switch {
		margin-left: 24px;
		display: inline-flex;
		gap: 2px;
		border: 1px solid #e8dfd4;
		border-radius: 999px;
		padding: 3px;
		background: #ffffff;
	}
	.lang-switch a {
		font-size: 11px;
		font-weight: 700;
		padding: 5px 10px;
		border-radius: 999px;
		color: #7d7066;
	}
	.lang-switch a.active {
		background: #362419;
		color: #fff;
	}
	.hero {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 40px;
		padding-top: 32px;
		padding-bottom: 72px;
	}
	.hero-copy {
		padding: 30px 0;
	}
	.eyebrow {
		display: flex;
		align-items: center;
		gap: 9px;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.17em;
	}
	.eyebrow span {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #a86434;
	}
	.hero h1 {
		font-size: clamp(38px, 5vw, 62px);
		line-height: 1.26;
		letter-spacing: -0.07em;
		margin: 28px 0 22px;
	}
	.hero-title-main {
		white-space: nowrap;
	}
	.hero h1 em {
		font-style: normal;
		color: #a86434;
	}
	.hero-description {
		font-size: 15px;
		line-height: 1.9;
		color: #6b5e55;
	}
	.button {
		margin-top: 24px;
		padding: 17px 21px;
		display: inline-flex;
		align-items: center;
		gap: 45px;
		border-radius: 4px;
		background: #362419;
		color: #fff;
		font-size: 13px;
		font-weight: 700;
	}
	.button:hover {
		background: #473123;
	}
	.button span {
		font-size: 18px;
	}
	.hero-art {
		position: relative;
		min-height: 410px;
		border-radius: 8px;
		background: #efe6d8;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.hero-art:before,
	.hero-art:after {
		content: "";
		position: absolute;
		border: 1px solid #d9cbb8;
		border-radius: 50%;
		width: 410px;
		height: 410px;
	}
	.hero-art:after {
		width: 330px;
		height: 330px;
	}
	.hero-art img {
		position: relative;
		z-index: 1;
		display: block;
		width: 100%;
		height: auto;
	}
	.art-label,
	.art-stamp {
		position: absolute;
		z-index: 2;
		font-weight: 800;
		font-size: 10px;
		letter-spacing: 0.12em;
		line-height: 1.5;
	}
	.art-label {
		top: 25px;
		left: 27px;
	}
	.art-label span {
		color: #a86434;
		font-size: 20px;
	}
	.art-stamp {
		bottom: 23px;
		right: 26px;
		text-align: right;
	}
	.art-stamp span {
		font-size: 20px;
		color: #a86434;
	}
	.ticker {
		background: #362419;
		color: #f7f2eb;
		padding: 17px 0;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.15em;
	}
	.ticker .wrap {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 10px;
	}
	.ticker span {
		font-size: 18px;
		color: #d8c5b0;
	}
	.stores {
		padding-top: 96px;
		padding-bottom: 80px;
	}
	.section-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 35px;
	}
	.section-heading h2 {
		font-size: clamp(27px, 3vw, 38px);
		letter-spacing: -0.06em;
		margin: 20px 0 0;
	}
	.section-heading h2 span {
		color: #a86434;
	}
	.section-heading > p {
		font-size: 13px;
		line-height: 1.7;
		color: #7d7066;
		margin: 0;
		max-width: 340px;
	}
	.store-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 16px;
	}
	.store-card {
		position: relative;
		padding: 26px;
		border: 1px solid #e8dfd4;
		background: #ffffff;
		border-radius: 6px;
	}
	.card-icon {
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		border-radius: 50%;
		background: #f5efe6;
		color: #85634a;
		font-size: 26px;
	}
	.card-area {
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #a86434;
		margin: 20px 0 6px;
	}
	.store-card h3 {
		margin: 0 0 6px;
		font-size: 22px;
		letter-spacing: -0.04em;
	}
	.card-tagline {
		font-weight: 700;
		color: #362419;
		margin: 0 0 12px;
	}
	.store-card p {
		font-size: 13px;
		line-height: 1.75;
		color: #6b5e55;
	}
	.card-facts {
		margin: 18px 0;
		border-top: 1px solid #f5efe6;
	}
	.card-facts > div {
		display: grid;
		grid-template-columns: 72px 1fr;
		gap: 12px;
		padding: 10px 0;
		border-bottom: 1px solid #f5efe6;
		font-size: 13px;
	}
	.card-facts dt {
		font-weight: 800;
		color: #362419;
	}
	.card-facts dd {
		margin: 0;
		color: #6b5e55;
		line-height: 1.6;
	}
	.card-facts address {
		font-style: normal;
	}
	.card-facts a {
		text-decoration: underline;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		list-style: none;
		padding: 0;
		margin: 0 0 14px;
	}
	.chips li {
		font-size: 11px;
		font-weight: 700;
		background: #f5efe6;
		color: #6e4e37;
		border-radius: 999px;
		padding: 5px 10px;
	}
	.card-products {
		font-size: 12px;
	}
	.card-links {
		list-style: none;
		padding: 0;
		margin: 16px 0 0;
		display: grid;
		gap: 8px;
		font-size: 13px;
		font-weight: 700;
	}
	.card-links a:hover {
		color: #a86434;
	}
	.faq {
		padding-bottom: 110px;
	}
	.faq details {
		border-top: 1px solid #e8dfd4;
		padding: 18px 4px;
	}
	.faq details:last-child {
		border-bottom: 1px solid #e8dfd4;
	}
	.faq summary {
		font-size: 15px;
		font-weight: 800;
		cursor: pointer;
	}
	.faq p {
		font-size: 13px;
		line-height: 1.8;
		color: #6b5e55;
		margin: 12px 0 0;
		max-width: 760px;
	}
	footer {
		background: #f2ebe0;
	}
	.footer-inner {
		padding: 32px 0;
		display: flex;
		align-items: flex-start;
		gap: 24px;
	}
	.footer-inner strong {
		font-size: 13px;
		letter-spacing: -0.03em;
		white-space: nowrap;
	}
	.footer-inner strong span {
		color: #a86434;
	}
	.footer-inner p,
	.footer-inner small {
		font-size: 11px;
		line-height: 1.8;
		color: #7d7066;
		margin: 0;
	}
	.footer-inner small {
		margin-left: auto;
		white-space: nowrap;
	}
	.footer-inner a {
		text-decoration: underline;
	}
	.button-secondary {
		background: #ffffff;
		color: #362419;
		border: 1px solid #d9cbb8;
	}
	.button-secondary:hover {
		background: #f5efe6;
		border-color: #a86434;
	}
	@media (max-width: 780px) {
		.site-shell {
			word-break: keep-all;
		}
		.wrap {
			width: calc(100% - 32px);
		}
		.header {
			min-height: auto;
			flex-direction: column;
			align-items: flex-start;
			padding: 16px 0;
			gap: 12px;
		}
		nav {
			width: 100%;
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: 10px 14px;
			padding-top: 10px;
			border-top: 1px solid #e8dfd4;
		}
		.nav-link {
			margin-left: 0;
			font-size: 13px;
		}
		.lang-switch {
			margin-left: auto;
		}
		.hero {
			grid-template-columns: 1fr;
			gap: 20px;
			padding-top: 12px;
			padding-bottom: 36px;
		}
		.hero-copy {
			padding: 12px 0 4px;
		}
		.hero h1 {
			font-size: clamp(28px, 8vw, 36px);
			line-height: 1.3;
			margin: 14px 0 14px;
		}
		.hero-title-main {
			white-space: normal;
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
		}
		.hero-art {
			min-height: auto;
		}
		.ticker {
			font-size: 11px;
			letter-spacing: 0.04em;
			padding: 12px 0;
		}
		.ticker .wrap {
			flex-wrap: wrap;
			justify-content: center;
			text-align: center;
			gap: 6px 10px;
		}
		.ticker span {
			font-size: 14px;
		}
		.stores {
			padding-top: 48px;
			padding-bottom: 44px;
		}
		.section-heading {
			align-items: start;
			flex-direction: column;
			gap: 10px;
			margin-bottom: 24px;
		}
		.store-grid {
			grid-template-columns: 1fr;
			gap: 16px;
		}
		.store-card {
			padding: 22px 18px;
		}
		.faq {
			padding-bottom: 52px;
		}
		.footer-inner {
			flex-direction: column;
			gap: 10px;
			padding: 24px 0;
		}
		.footer-inner p,
		.footer-inner small {
			font-size: 12px;
			white-space: normal;
		}
		.footer-inner small {
			margin: 6px 0 0;
		}
	}
</style>
