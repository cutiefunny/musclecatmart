<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import {
		site, stores, locales, localeList, localeUrl,
		createStoreJsonLd, createSiteJsonLd, createFaqJsonLd, serializeJsonLd
	} from '#lib/data/stores.js';

	let { locale = locales.ko } = $props();
	const ui = $derived(locale.ui);
	const canonical = $derived(pageUrl(locale));
	const jsonLd = $derived([
		...createSiteJsonLd(locale),
		...stores.map((store) => createStoreJsonLd(store, locale)),
		createFaqJsonLd(locale)
	].map(withBaseUrls));

	function pageUrl(target) {
		return new URL(`${basePath()}${target.path}`, localeUrl(target)).href;
	}

	function basePath() {
		return new URL(resolve('/'), page.url).pathname.replace(/\/$/, '');
	}

	// Adjust only local JSON-LD identifiers and URLs, not external links.
	function withBaseUrls(value) {
		if (Array.isArray(value)) return value.map(withBaseUrls);
		if (!value || typeof value !== 'object') return value;
		return Object.fromEntries(Object.entries(value).map(([key, item]) => {
			if ((key === 'url' || key === '@id') && typeof item === 'string' &&
				(item === site.url || item.startsWith(`${site.url}/`))) {
				const target = localeList.find((entry) => item === localeUrl(entry) || item.startsWith(`${localeUrl(entry)}#`));
				if (target) return [key, pageUrl(target) + item.slice(localeUrl(target).length)];
				return [key, `${site.url}${basePath()}${item.slice(site.url.length) || '/'}`];
			}
			return [key, withBaseUrls(item)];
		}));
	}

	$effect(() => {
		document.documentElement.lang = locale.lang;
	});
</script>

<svelte:head>
	<title>{locale.title}</title>
	<meta name="description" content={locale.description} />
	<meta name="robots" content="index, follow, max-image-preview:large" />
	<link rel="canonical" href={canonical} />
	{#each localeList as alternate}
		<link rel="alternate" hreflang={alternate.hreflang} href={pageUrl(alternate)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={pageUrl(locales.ko)} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={locale.title} />
	<meta property="og:description" content={locale.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={locale.ogLocale} />
	{#each localeList.filter((item) => item.lang !== locale.lang) as alternate}
		<meta property="og:locale:alternate" content={alternate.ogLocale} />
	{/each}
	<meta name="twitter:card" content="summary" />
	{#each jsonLd as data}
		{@html `<script type="application/ld+json">${serializeJsonLd(data)}<\/script>`}
	{/each}
</svelte:head>

<div class="site-shell" lang={locale.lang}>
	<header class="header wrap">
		<a class="brand" href="#top" aria-label={ui.home}>
			<span class="brand-icon" aria-hidden="true">✳</span>
			<span>MUSCLECAT<span class="brand-light">MART</span><small>머슬캣마트</small></span>
		</a>
		<nav aria-label={locale.lang === 'ko' ? '주요 메뉴' : locale.lang === 'ja' ? 'メインメニュー' : 'Main menu'}>
			<a class="nav-link" href="#stores">{ui.navStores} <span aria-hidden="true">↗</span></a>
			<a class="nav-link" href="#faq">{ui.navFaq}</a>
			<span class="lang-switch">
				{#each localeList as alternate}
					<a href={resolve(alternate.path.slice(1))} hreflang={alternate.hreflang} lang={alternate.lang}
						aria-current={alternate.lang === locale.lang ? 'page' : undefined}
						class:active={alternate.lang === locale.lang}>{alternate.label}</a>
				{/each}
			</span>
		</nav>
	</header>

	<main id="top">
		<section class="hero wrap" aria-labelledby="hero-title">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> {ui.heroEyebrow}</p>
				<h1 id="hero-title">{ui.heroTitle[0]}<br /><em>{ui.heroTitle[1]}</em></h1>
				<p class="hero-description">{ui.heroDescription}</p>
				<a class="button" href="#stores">{ui.heroButton} <span aria-hidden="true">↗</span></a>
			</div>
			<div class="hero-art" aria-hidden="true">
				<div class="art-label">A LITTLE MORE<br />ENERGY FOR YOU <span>✳</span></div>
				<svg viewBox="0 0 360 340" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M61 155 79 48l72 48c19-4 40-4 59 0l72-48 18 107c15 22 22 45 22 68 0 69-63 106-142 106S38 292 38 223c0-23 8-46 23-68Z" fill="#F7F1DE" stroke="#183F35" stroke-width="6" stroke-linejoin="round"/>
					<path d="m87 75 4 57 39-25-43-32Zm186 0-4 57-39-25 43-32Z" fill="#DFAD85"/>
					<ellipse cx="127" cy="195" rx="8" ry="12" fill="#183F35"/><ellipse cx="233" cy="195" rx="8" ry="12" fill="#183F35"/>
					<path d="M172 218h16l-8 9-8-9Zm8 9v9m0 0c-6 10-17 10-22 3m22-3c6 10 17 10 22 3" stroke="#183F35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
					<path d="m85 222-35-6m35 21-33 5m223-20 35-6m-35 21 33 5" stroke="#183F35" stroke-width="4" stroke-linecap="round"/>
				</svg>
				<div class="art-stamp">OPEN<br />24 HOURS <span>✦</span></div>
			</div>
		</section>

		<div class="ticker" aria-hidden="true"><div class="wrap">{ui.ticker[0]} <span>✳</span> {ui.ticker[1]} <span>✳</span> {ui.ticker[2]}</div></div>

		<section class="stores wrap" id="stores" aria-labelledby="stores-title">
			<div class="section-heading">
				<div><p class="eyebrow"><span></span> EXPLORE THE MART</p><h2 id="stores-title">{ui.storesTitle}<span>.</span></h2></div>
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
							<div><dt>{ui.address}</dt><dd><address lang="ko">{store.address}</address></dd></div>
							<div><dt>{ui.hours}</dt><dd>{text.hours}<br /><small>{text.hoursNote}</small></dd></div>
							<div><dt>{ui.phone}</dt><dd><a href={`tel:${store.telephone}`}>{store.telephone}</a></dd></div>
							<div><dt>{ui.rating}</dt><dd>{ui.ratingText(store)}<br />{ui.naverText(store)}</dd></div>
						</dl>
						<ul class="chips" aria-label={ui.reviewKeywordsLabel}>
							{#each text.reviewKeywords as keyword}<li>{keyword}</li>{/each}
						</ul>
						<p class="card-products"><strong>{ui.products}</strong> {text.products.join(' · ')}</p>
						<ul class="card-links">
							<li><a href={store.links.googleMaps} target="_blank" rel="noopener">{ui.links.googleMaps}</a></li>
							<li><a href={store.links.naverMap} target="_blank" rel="noopener">{ui.links.naverMap}</a></li>
							<li><a href={store.links.onlineStore} target="_blank" rel="noopener">{ui.links.onlineStore}</a></li>
							<li><a href={store.links.instagram} target="_blank" rel="noopener">{ui.links.instagram}</a></li>
						</ul>
					</article>
				{/each}
			</div>
		</section>

		<section class="faq wrap" id="faq" aria-labelledby="faq-title">
			<div class="section-heading">
				<div><p class="eyebrow"><span></span> FAQ</p><h2 id="faq-title">{ui.faqTitle}<span>.</span></h2></div>
			</div>
			{#each locale.faqs as faq}
				<details><summary>{faq.question}</summary><p>{faq.answer}</p></details>
			{/each}
		</section>
	</main>

	<footer>
		<div class="wrap footer-inner">
			<strong>MUSCLECATMART <span>✳</span></strong>
			<p>
				{locale.stores['musclecat-japhwajeom'].displayName} · <span lang="ko">{stores[0].address}</span><br />
				{locale.stores['musclecat-rocknroll'].displayName} · <span lang="ko">{stores[1].address}</span><br />
				{ui.footerNote} · <a href={`tel:${stores[0].telephone}`}>{stores[0].telephone}</a> ·
				<a href={`mailto:${site.email}`}>{site.email}</a>
			</p>
			<small>© {new Date().getFullYear()} MUSCLECATMART</small>
		</div>
	</footer>
</div>

<style>
	:global(*){box-sizing:border-box} :global(html){scroll-behavior:smooth} :global(body){margin:0;background:#f8f7ef;color:#173c32;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;word-break:keep-all} :global(a){color:inherit;text-decoration:none} :global(a:focus-visible){outline:3px solid #e57949;outline-offset:5px}
	.wrap{width:min(1120px,calc(100% - 64px));margin:auto}.header{min-height:92px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 0}.brand{display:flex;gap:10px;align-items:center;font-size:15px;font-weight:900;letter-spacing:-.7px;line-height:1}.brand-icon{font-size:35px}.brand-light{font-weight:500}.brand small{display:block;font-size:10px;font-weight:600;letter-spacing:.1em;margin-top:5px}nav{display:flex;align-items:center;flex-wrap:wrap;gap:4px}.nav-link{font-size:13px;font-weight:700;margin-left:24px}.nav-link span{margin-left:10px}.lang-switch{margin-left:24px;display:inline-flex;gap:2px;border:1px solid #dde4d9;border-radius:999px;padding:3px;background:#fffefa}.lang-switch a{font-size:11px;font-weight:700;padding:5px 10px;border-radius:999px;color:#76827a}.lang-switch a.active{background:#1a493b;color:#fff}
	.hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px;padding-top:32px;padding-bottom:72px}.hero-copy{padding:30px 0}.eyebrow{display:flex;align-items:center;gap:9px;font-size:10px;font-weight:800;letter-spacing:.17em}.eyebrow span{width:7px;height:7px;border-radius:50%;background:#df784a}.hero h1{font-size:clamp(38px,5vw,62px);line-height:1.26;letter-spacing:-.07em;margin:28px 0 22px}.hero h1 em{font-style:normal;color:#e1774b}.hero-description{font-size:15px;line-height:1.9;color:#64736c}.button{margin-top:24px;padding:17px 21px;display:inline-flex;align-items:center;gap:45px;border-radius:4px;background:#1a493b;color:#fff;font-size:13px;font-weight:700}.button:hover{background:#28604e}.button span{font-size:18px}.hero-art{position:relative;min-height:410px;border-radius:8px;background:#c9dbb8;display:flex;align-items:center;justify-content:center;overflow:hidden}.hero-art:before,.hero-art:after{content:'';position:absolute;border:1px solid #a9c49b;border-radius:50%;width:410px;height:410px}.hero-art:after{width:330px;height:330px}.hero-art svg{position:relative;z-index:1;width:70%;max-width:330px}.art-label,.art-stamp{position:absolute;z-index:2;font-weight:800;font-size:10px;letter-spacing:.12em;line-height:1.5}.art-label{top:25px;left:27px}.art-label span{color:#e1774b;font-size:20px}.art-stamp{bottom:23px;right:26px;text-align:right}.art-stamp span{font-size:20px;color:#e1774b}
	.ticker{background:#1b493b;color:#e5eedc;padding:17px 0;font-size:10px;font-weight:800;letter-spacing:.15em}.ticker .wrap{display:flex;justify-content:space-between;align-items:center;gap:10px}.ticker span{font-size:18px;color:#c5dba8}.stores{padding-top:96px;padding-bottom:80px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:35px}.section-heading h2{font-size:clamp(27px,3vw,38px);letter-spacing:-.06em;margin:20px 0 0}.section-heading h2 span{color:#df784a}.section-heading>p{font-size:13px;line-height:1.7;color:#76827a;margin:0;max-width:340px}
	.store-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.store-card{position:relative;padding:26px;border:1px solid #dde4d9;background:#fffefa;border-radius:6px}.card-icon{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#e8f0df;color:#58826b;font-size:26px}.card-area{font-size:11px;font-weight:800;letter-spacing:.08em;color:#df784a;margin:20px 0 6px}.store-card h3{margin:0 0 6px;font-size:22px;letter-spacing:-.04em}.card-tagline{font-weight:700;color:#1a493b;margin:0 0 12px}.store-card p{font-size:13px;line-height:1.75;color:#5f6f66}
	.card-facts{margin:18px 0;border-top:1px solid #e6ebdf}.card-facts>div{display:grid;grid-template-columns:72px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid #e6ebdf;font-size:13px}.card-facts dt{font-weight:800;color:#173c32}.card-facts dd{margin:0;color:#5f6f66;line-height:1.6}.card-facts address{font-style:normal}.card-facts a{text-decoration:underline}
	.chips{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:0 0 14px}.chips li{font-size:11px;font-weight:700;background:#e8f0df;color:#3d6650;border-radius:999px;padding:5px 10px}.card-products{font-size:12px}.card-links{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px;font-size:13px;font-weight:700}.card-links a:hover{color:#df784a}
	.faq{padding-bottom:110px}.faq details{border-top:1px solid #dde4d9;padding:18px 4px}.faq details:last-child{border-bottom:1px solid #dde4d9}.faq summary{font-size:15px;font-weight:800;cursor:pointer}.faq p{font-size:13px;line-height:1.8;color:#5f6f66;margin:12px 0 0;max-width:760px}
	footer{background:#e9eee2}.footer-inner{padding:32px 0;display:flex;align-items:flex-start;gap:24px}.footer-inner strong{font-size:13px;letter-spacing:-.03em;white-space:nowrap}.footer-inner strong span{color:#e1774b}.footer-inner p,.footer-inner small{font-size:11px;line-height:1.8;color:#718075;margin:0}.footer-inner small{margin-left:auto;white-space:nowrap}.footer-inner a{text-decoration:underline}
	@media(max-width:700px){.wrap{width:calc(100% - 40px)}.header{min-height:75px}.nav-link{margin-left:14px}.lang-switch{margin-left:14px}.hero{grid-template-columns:1fr;gap:10px;padding-top:10px;padding-bottom:36px}.hero-copy{padding:20px 0}.hero h1{margin:20px 0}.hero-art{min-height:310px}.hero-art svg{max-width:260px}.ticker{font-size:8px;letter-spacing:.06em}.stores{padding-top:70px;padding-bottom:60px}.section-heading{align-items:start;flex-direction:column}.store-grid{grid-template-columns:1fr}.faq{padding-bottom:75px}.footer-inner{flex-direction:column;gap:8px}.footer-inner small{margin:8px 0 0}}
</style>
