<script>
	import {
		site,
		stores,
		faqs,
		SITE_URL,
		createStoreJsonLd,
		createSiteJsonLd,
		createFaqJsonLd,
		serializeJsonLd
	} from '#lib/data/stores.js';

	const jsonLd = [...createSiteJsonLd(), ...stores.map(createStoreJsonLd), createFaqJsonLd()];
	const title = '머슬캣마트 | 홍대·상수 24시간 무인 소품샵 근육고양이잡화점·근육고양이롹앤롤';
	const description =
		'머슬캣마트는 서울 홍대·상수에서 24시간 무인 소품샵 근육고양이잡화점(독막로15길 19)과 근육고양이롹앤롤(어울마당로 35)을 운영합니다. 고양이·운동·음악 테마 자체 제작 굿즈, 티셔츠, 키링, 기타 피크를 판매합니다.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index, follow, max-image-preview:large" />
	<link rel="canonical" href={SITE_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={SITE_URL} />
	<meta property="og:locale" content="ko_KR" />
	<meta name="twitter:card" content="summary" />
	{#each jsonLd as data}
		{@html `<script type="application/ld+json">${serializeJsonLd(data)}<\/script>`}
	{/each}
</svelte:head>

<div class="site-shell">
	<header class="header wrap">
		<a class="brand" href="#top" aria-label="머슬캣마트 홈">
			<span class="brand-icon" aria-hidden="true">✳</span>
			<span>MUSCLECAT<span class="brand-light">MART</span><small>머슬캣마트</small></span>
		</a>
		<nav aria-label="주요 메뉴">
			<a class="nav-link" href="#stores">매장 둘러보기 <span aria-hidden="true">↗</span></a>
			<a class="nav-link" href="#faq">자주 묻는 질문</a>
		</nav>
	</header>

	<main id="top">
		<section class="hero wrap" aria-labelledby="hero-title">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> HONGDAE · SANGSU · OPEN 24 HOURS</p>
				<h1 id="hero-title">홍대·상수, 고양이와 운동과<br /><em>락앤롤</em>이 있는 소품샵.</h1>
				<p class="hero-description">
					머슬캣마트는 서울 마포구 홍대·상수에서 24시간 무인 소품샵 두 곳,
					<strong>근육고양이잡화점</strong>과 <strong>근육고양이롹앤롤</strong>을 운영합니다.
					고양이와 운동, 음악을 주제로 자체 제작한 강력하고 귀여운 굿즈를 만나보세요.
				</p>
				<a class="button" href="#stores">매장 둘러보기 <span aria-hidden="true">↗</span></a>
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

		<div class="ticker" aria-hidden="true"><div class="wrap">24시간 무인 소품샵 <span>✳</span> 홍대 · 상수 <span>✳</span> MUSCLECAT MART</div></div>

		<section class="stores wrap" id="stores" aria-labelledby="stores-title">
			<div class="section-heading">
				<div><p class="eyebrow"><span></span> EXPLORE THE MART</p><h2 id="stores-title">우리의 매장을 소개해요<span>.</span></h2></div>
				<p>홍대·상수에 있는 두 매장 모두<br />24시간 연중무휴 무인으로 운영돼요.</p>
			</div>
			<div class="store-grid">
				{#each stores as store}
					<article class="store-card" id={store.id}>
						<span class="card-icon" aria-hidden="true">✳</span>
						<p class="card-area">{store.area}</p>
						<h3>{store.name}</h3>
						<p class="card-tagline">{store.tagline}</p>
						<p>{store.description}</p>
						<dl class="card-facts">
							<div><dt>주소</dt><dd><address>{store.address}</address></dd></div>
							<div><dt>영업시간</dt><dd>{store.hours}<br /><small>{store.hoursNote}</small></dd></div>
							<div><dt>전화</dt><dd><a href={`tel:${store.telephone}`}>{store.telephone}</a></dd></div>
							<div>
								<dt>평가</dt>
								<dd>
									{store.rating.source} ★ {store.rating.value.toFixed(1)} (리뷰 {store.rating.count}개,
									{store.rating.checkedAt} 기준)
									{#if store.naverReviews.total}
										<br />네이버 지도 리뷰 {store.naverReviews.total}개
										{#if store.naverReviews.visitor}(방문자 {store.naverReviews.visitor} · 블로그 {store.naverReviews.blog}){/if}
									{/if}
								</dd>
							</div>
						</dl>
						<ul class="chips" aria-label="방문자 리뷰 키워드">
							{#each store.reviewKeywords as keyword}<li>{keyword}</li>{/each}
						</ul>
						<p class="card-products"><strong>판매 상품</strong> {store.products.join(' · ')}</p>
						<ul class="card-links">
							<li><a href={store.links.googleMaps} target="_blank" rel="noopener">Google 지도에서 보기 ↗</a></li>
							<li><a href={store.links.naverMap} target="_blank" rel="noopener">네이버 지도에서 보기 ↗</a></li>
							<li><a href={store.links.onlineStore} target="_blank" rel="noopener">온라인 스토어 ↗</a></li>
							<li><a href={store.links.instagram} target="_blank" rel="noopener">인스타그램 @musclecat_mart ↗</a></li>
						</ul>
					</article>
				{/each}
			</div>
		</section>

		<section class="faq wrap" id="faq" aria-labelledby="faq-title">
			<div class="section-heading">
				<div><p class="eyebrow"><span></span> FAQ</p><h2 id="faq-title">자주 묻는 질문<span>.</span></h2></div>
			</div>
			{#each faqs as faq}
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
				근육고양이잡화점 · 서울특별시 마포구 독막로15길 19 1층<br />
				근육고양이롹앤롤 · 서울특별시 마포구 어울마당로 35 1층<br />
				24시간 연중무휴 무인매장 · <a href="tel:0507-1497-1379">0507-1497-1379</a> ·
				<a href="mailto:{site.email}">{site.email}</a>
			</p>
			<small>© {new Date().getFullYear()} MUSCLECATMART</small>
		</div>
	</footer>
</div>

<style>
	:global(*){box-sizing:border-box} :global(html){scroll-behavior:smooth} :global(body){margin:0;background:#f8f7ef;color:#173c32;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;word-break:keep-all} :global(a){color:inherit;text-decoration:none} :global(a:focus-visible){outline:3px solid #e57949;outline-offset:5px}
	.wrap{width:min(1120px,calc(100% - 64px));margin:auto}.header{height:92px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;gap:10px;align-items:center;font-size:15px;font-weight:900;letter-spacing:-.7px;line-height:1}.brand-icon{font-size:35px}.brand-light{font-weight:500}.brand small{display:block;font-size:10px;font-weight:600;letter-spacing:.1em;margin-top:5px}.nav-link{font-size:13px;font-weight:700;margin-left:24px}.nav-link span{margin-left:10px}
	.hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px;padding-top:32px;padding-bottom:72px}.hero-copy{padding:30px 0}.eyebrow{display:flex;align-items:center;gap:9px;font-size:10px;font-weight:800;letter-spacing:.17em}.eyebrow span{width:7px;height:7px;border-radius:50%;background:#df784a}.hero h1{font-size:clamp(38px,5vw,62px);line-height:1.26;letter-spacing:-.07em;margin:28px 0 22px}.hero h1 em{font-style:normal;color:#e1774b}.hero-description{font-size:15px;line-height:1.9;color:#64736c}.button{margin-top:24px;padding:17px 21px;display:inline-flex;align-items:center;gap:45px;border-radius:4px;background:#1a493b;color:#fff;font-size:13px;font-weight:700}.button:hover{background:#28604e}.button span{font-size:18px}.hero-art{position:relative;min-height:410px;border-radius:8px;background:#c9dbb8;display:flex;align-items:center;justify-content:center;overflow:hidden}.hero-art:before,.hero-art:after{content:'';position:absolute;border:1px solid #a9c49b;border-radius:50%;width:410px;height:410px}.hero-art:after{width:330px;height:330px}.hero-art svg{position:relative;z-index:1;width:70%;max-width:330px}.art-label,.art-stamp{position:absolute;z-index:2;font-weight:800;font-size:10px;letter-spacing:.12em;line-height:1.5}.art-label{top:25px;left:27px}.art-label span{color:#e1774b;font-size:20px}.art-stamp{bottom:23px;right:26px;text-align:right}.art-stamp span{font-size:20px;color:#e1774b}
	.ticker{background:#1b493b;color:#e5eedc;padding:17px 0;font-size:10px;font-weight:800;letter-spacing:.15em}.ticker .wrap{display:flex;justify-content:space-between;align-items:center;gap:10px}.ticker span{font-size:18px;color:#c5dba8}.stores{padding-top:96px;padding-bottom:80px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:35px}.section-heading h2{font-size:clamp(27px,3vw,38px);letter-spacing:-.06em;margin:20px 0 0}.section-heading h2 span{color:#df784a}.section-heading>p{font-size:13px;line-height:1.7;color:#76827a;margin:0}
	.store-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.store-card{position:relative;padding:26px;border:1px solid #dde4d9;background:#fffefa;border-radius:6px}.card-icon{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#e8f0df;color:#58826b;font-size:26px}.card-area{font-size:11px;font-weight:800;letter-spacing:.08em;color:#df784a;margin:20px 0 6px}.store-card h3{margin:0 0 6px;font-size:22px;letter-spacing:-.04em}.card-tagline{font-weight:700;color:#1a493b;margin:0 0 12px}.store-card p{font-size:13px;line-height:1.75;color:#5f6f66}
	.card-facts{margin:18px 0;border-top:1px solid #e6ebdf}.card-facts>div{display:grid;grid-template-columns:72px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid #e6ebdf;font-size:13px}.card-facts dt{font-weight:800;color:#173c32}.card-facts dd{margin:0;color:#5f6f66;line-height:1.6}.card-facts address{font-style:normal}.card-facts a{text-decoration:underline}
	.chips{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:0 0 14px}.chips li{font-size:11px;font-weight:700;background:#e8f0df;color:#3d6650;border-radius:999px;padding:5px 10px}.card-products{font-size:12px}.card-links{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px;font-size:13px;font-weight:700}.card-links a:hover{color:#df784a}
	.faq{padding-bottom:110px}.faq details{border-top:1px solid #dde4d9;padding:18px 4px}.faq details:last-child{border-bottom:1px solid #dde4d9}.faq summary{font-size:15px;font-weight:800;cursor:pointer}.faq p{font-size:13px;line-height:1.8;color:#5f6f66;margin:12px 0 0;max-width:760px}
	footer{background:#e9eee2}.footer-inner{padding:32px 0;display:flex;align-items:flex-start;gap:24px}.footer-inner strong{font-size:13px;letter-spacing:-.03em;white-space:nowrap}.footer-inner strong span{color:#e1774b}.footer-inner p,.footer-inner small{font-size:11px;line-height:1.8;color:#718075;margin:0}.footer-inner small{margin-left:auto;white-space:nowrap}.footer-inner a{text-decoration:underline}
	@media(max-width:700px){.wrap{width:calc(100% - 40px)}.header{height:75px}.nav-link{margin-left:14px}.hero{grid-template-columns:1fr;gap:10px;padding-top:10px;padding-bottom:36px}.hero-copy{padding:20px 0}.hero h1{margin:20px 0}.hero-art{min-height:310px}.hero-art svg{max-width:260px}.ticker{font-size:8px;letter-spacing:.06em}.stores{padding-top:70px;padding-bottom:60px}.section-heading{align-items:start;flex-direction:column}.store-grid{grid-template-columns:1fr}.faq{padding-bottom:75px}.footer-inner{flex-direction:column;gap:8px}.footer-inner small{margin:8px 0 0}}
</style>
