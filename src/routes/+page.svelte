<script>
	import { stores, createStoreJsonLd, serializeJsonLd } from '#lib/data/stores.js';

	const jsonLd = stores.map(createStoreJsonLd);
</script>

<svelte:head>
	<title>머슬캣마트 | 더 즐거운 일상을 위한 발견</title>
	<meta name="description" content="머슬캣마트에서 일상에 활력을 더하는 매장을 만나보세요." />
	{#each jsonLd as storeData}
		{@html `<script type="application/ld+json">${serializeJsonLd(storeData)}<\/script>`}
	{/each}
</svelte:head>

<div class="site-shell">
	<header class="header wrap">
		<a class="brand" href="#top" aria-label="머슬캣마트 홈">
			<span class="brand-icon" aria-hidden="true">✳</span>
			<span>MUSCLECAT<span class="brand-light">MART</span><small>머슬캣마트</small></span>
		</a>
		<a class="nav-link" href="#stores">매장 둘러보기 <span aria-hidden="true">↗</span></a>
	</header>

	<main id="top">
		<section class="hero wrap" aria-labelledby="hero-title">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> GOOD ENERGY, EVERY DAY</p>
				<h1 id="hero-title">당신의 일상에<br /><em>좋은 에너지</em>를.</h1>
				<p class="hero-description">기분 좋은 발견이 시작되는 곳.<br />머슬캣마트에서 취향에 꼭 맞는 매장을 만나보세요.</p>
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
				<div class="art-stamp">STAY<br />CURIOUS <span>✦</span></div>
			</div>
		</section>

		<div class="ticker" aria-hidden="true"><div class="wrap">A LITTLE FIND, A LOT OF JOY <span>✳</span> YOUR EVERYDAY, BETTER <span>✳</span> MUSCLECAT MART</div></div>

		<section class="stores wrap" id="stores" aria-labelledby="stores-title">
			<div class="section-heading">
				<div><p class="eyebrow"><span></span> EXPLORE THE MART</p><h2 id="stores-title">우리의 매장을 소개해요<span>.</span></h2></div>
				<p>머슬캣마트가 모아 놓은<br />다양한 매장을 둘러보세요.</p>
			</div>
			{#if stores.length}
				<div class="store-grid">
					{#each stores as store}
						<a class="store-card" href={store.url}>
							<span class="card-icon" aria-hidden="true">✳</span><span class="card-arrow" aria-hidden="true">↗</span>
							<h3>{store.name}</h3><p>{store.description}</p>
							{#if store.address}<small>{store.address}</small>{/if}
						</a>
					{/each}
				</div>
			{:else}
				<div class="empty-state"><span aria-hidden="true">✳</span><div><h3>새로운 매장을 준비하고 있어요</h3><p>조금만 기다려 주세요. 반가운 소식으로 찾아올게요.</p></div></div>
			{/if}
		</section>
	</main>

	<footer><div class="wrap footer-inner"><strong>MUSCLECATMART <span>✳</span></strong><p>작은 발견으로 채우는 더 좋은 하루.</p><small>© {new Date().getFullYear()} MUSCLECATMART</small></div></footer>
</div>

<style>
	:global(*){box-sizing:border-box} :global(html){scroll-behavior:smooth} :global(body){margin:0;background:#f8f7ef;color:#173c32;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;word-break:keep-all} :global(a){color:inherit;text-decoration:none} :global(a:focus-visible){outline:3px solid #e57949;outline-offset:5px}
	.wrap{width:min(1120px,calc(100% - 64px));margin:auto}.header{height:92px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;gap:10px;align-items:center;font-size:15px;font-weight:900;letter-spacing:-.7px;line-height:1}.brand-icon{font-size:35px}.brand-light{font-weight:500}.brand small{display:block;font-size:10px;font-weight:600;letter-spacing:.1em;margin-top:5px}.nav-link{font-size:13px;font-weight:700}.nav-link span{margin-left:10px}
	.hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px;padding-top:32px;padding-bottom:72px}.hero-copy{padding:30px 0}.eyebrow{display:flex;align-items:center;gap:9px;font-size:10px;font-weight:800;letter-spacing:.17em}.eyebrow span{width:7px;height:7px;border-radius:50%;background:#df784a}.hero h1{font-size:clamp(38px,5vw,62px);line-height:1.26;letter-spacing:-.07em;margin:28px 0 22px}.hero h1 em{font-style:normal;color:#e1774b}.hero-description{font-size:15px;line-height:1.9;color:#64736c}.button{margin-top:24px;padding:17px 21px;display:inline-flex;align-items:center;gap:45px;border-radius:4px;background:#1a493b;color:#fff;font-size:13px;font-weight:700}.button:hover{background:#28604e}.button span{font-size:18px}.hero-art{position:relative;min-height:410px;border-radius:8px;background:#c9dbb8;display:flex;align-items:center;justify-content:center;overflow:hidden}.hero-art:before,.hero-art:after{content:'';position:absolute;border:1px solid #a9c49b;border-radius:50%;width:410px;height:410px}.hero-art:after{width:330px;height:330px}.hero-art svg{position:relative;z-index:1;width:70%;max-width:330px}.art-label,.art-stamp{position:absolute;z-index:2;font-weight:800;font-size:10px;letter-spacing:.12em;line-height:1.5}.art-label{top:25px;left:27px}.art-label span{color:#e1774b;font-size:20px}.art-stamp{bottom:23px;right:26px;text-align:right}.art-stamp span{font-size:20px;color:#e1774b}
	.ticker{background:#1b493b;color:#e5eedc;padding:17px 0;font-size:10px;font-weight:800;letter-spacing:.15em}.ticker .wrap{display:flex;justify-content:space-between;align-items:center;gap:10px}.ticker span{font-size:18px;color:#c5dba8}.stores{padding-top:96px;padding-bottom:110px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:35px}.section-heading h2{font-size:clamp(27px,3vw,38px);letter-spacing:-.06em;margin:20px 0 0}.section-heading h2 span{color:#df784a}.section-heading>p{font-size:13px;line-height:1.7;color:#76827a;margin:0}.empty-state{min-height:180px;border:1px solid #dde4d9;background:#fffefa;border-radius:6px;display:flex;align-items:center;justify-content:center;gap:22px;padding:30px}.empty-state>span,.card-icon{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#e8f0df;color:#58826b;font-size:26px;flex-shrink:0}.empty-state h3,.store-card h3{margin:0 0 9px;font-size:16px}.empty-state p,.store-card p{margin:0;font-size:13px;line-height:1.7;color:#7a8780}.store-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.store-card{position:relative;min-height:210px;padding:26px;border:1px solid #dde4d9;background:#fffefa;border-radius:6px}.store-card:hover{border-color:#70947d}.store-card h3{margin-top:27px}.store-card small{display:block;margin-top:12px;color:#7a8780}.card-arrow{position:absolute;top:28px;right:28px}
	footer{background:#e9eee2}.footer-inner{padding:32px 0;display:flex;align-items:center;gap:24px}.footer-inner strong{font-size:13px;letter-spacing:-.03em}.footer-inner strong span{color:#e1774b}.footer-inner p,.footer-inner small{font-size:11px;color:#718075}.footer-inner small{margin-left:auto}
	@media(max-width:700px){.wrap{width:calc(100% - 40px)}.header{height:75px}.hero{grid-template-columns:1fr;gap:10px;padding-top:10px;padding-bottom:36px}.hero-copy{padding:20px 0}.hero h1{margin:20px 0}.hero-art{min-height:310px}.hero-art svg{max-width:260px}.ticker{font-size:8px;letter-spacing:.06em}.stores{padding-top:70px;padding-bottom:75px}.section-heading{align-items:start;flex-direction:column}.store-grid{grid-template-columns:1fr}.empty-state{justify-content:flex-start}.footer-inner{align-items:flex-start;flex-direction:column;gap:8px}.footer-inner p{margin:0}.footer-inner small{margin:8px 0 0}}
</style>
