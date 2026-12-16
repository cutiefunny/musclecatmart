// 근육고양이잡화점 허브사이트 데이터
// 매장 정보 출처: Google 지도 / 네이버 지도 등록 정보, 인스타그램 @musclecat_mart 프로필
// Review totals can change; refresh Naver counts and review highlights periodically.

// 운영 도메인 변경 시 이 주소 하나만 수정하면 메타데이터와 사이트맵이 함께 갱신됩니다.
export const SITE_URL = 'https://www.musclecatmart.com';
// Add static/og-image.png, then enable OG_IMAGE_ENABLED to publish image metadata.
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
export const OG_IMAGE_ENABLED = false;

export const NAVER_PLACE_URLS = Object.freeze({
	'musclecat-japhwajeom': 'https://map.naver.com/p/entry/place/1425025879',
	'musclecat-rocknroll': 'https://map.naver.com/p/entry/place/2010829704'
});

export const site = {
	name: '근육고양이잡화점',
	alternateName: ['MUSCLECATMART', '근육고양이 잡화점', 'Muscle Cat Mart'],
	url: SITE_URL,
	description:
		'근육고양이잡화점은 서울 마포구 홍대·상수 상권에서 도보 2~3분 거리의 24시간 무인 소품샵 근육고양이잡화점과 근육고양이롹앤롤을 운영하는 브랜드입니다. 홍대·상수 소품샵 투어 및 놀만한곳 코스로 들르기 좋으며, 고양이와 운동, 락 음악을 주제로 자체 제작한 굿즈를 판매합니다.',
	knowsAbout: [
		'홍대 소품샵',
		'상수 소품샵',
		'홍대 상수 놀만한곳',
		'24시간 무인 소품샵',
		'고양이 굿즈',
		'운동 헬스 굿즈',
		'락 음악 굿즈'
	],
	email: 'cutiefunny@naver.com',
	sameAs: [
		'https://www.instagram.com/musclecat_mart',
		'https://www.threads.com/@musclecat_mart',
		'https://smartstore.naver.com/musclecat',
		'https://musclecat-studio.com'
	]
};

export const stores = [
	{
		id: 'musclecat-japhwajeom',
		name: '근육고양이잡화점',
		alternateName: ['근육고양이 잡화점', 'Muscle Cat General Store'],
		tagline: '운동과 고양이로 가득한 홍대·상수 24시간 무인 소품샵',
		description:
			'근육고양이잡화점은 서울 마포구 상수동, 지하철 6호선 상수역 인근에 있는 24시간 무인 소품샵입니다. 고양이와 운동(헬스)을 주제로 자체 제작한 티셔츠, 키링, 에코백, 파우치, 컵받침, 엽서, 스티커 등 강력하고 귀여운 굿즈를 판매합니다. 사장이 사라진 무인매장이라 눈치 보지 않고 천천히 구경할 수 있어 홍대·상수 데이트 및 소품샵 투어 코스로 들르기 좋습니다.',
		category: '소품샵 · 선물 가게',
		address: '서울특별시 마포구 독막로15길 19 1층',
		addressParts: {
			streetAddress: '독막로15길 19 1층',
			postalCode: '04049',
			addressLocality: '마포구',
			addressRegion: '서울특별시',
			addressCountry: 'KR'
		},
		// Building-level geocoding reference: OpenStreetMap (ODbL), address search.
		coordinates: { latitude: 37.5486613, longitude: 126.921938 },
		area: '상수동 · 상수역 인근',
		// 네이버 지도 안심번호. Google 지도에는 010 번호가 등록돼 있어 통일이 필요함
		telephone: '010-8315-1379',
		hours: '24시간 영업 · 연중무휴 (무인매장)',
		hoursNote: '무인매장이며, 사장이 항상 인근을 어슬렁거립니다.',
		priceRange: '₩',
		naverReviews: { total: 198, visitor: 68, blog: 130 },
		reviewKeywords: [
			'특색 있는 제품이 많아요',
			'상품이 다양해요',
			'예쁜 소품이 많아요',
			'품질이 좋아요',
			'가성비가 좋아요'
		],
		products: [
			'오버핏 티셔츠',
			'크롭 티셔츠',
			'키링',
			'봉제인형 키링',
			'에코백',
			'파우치',
			'컵받침',
			'엽서',
			'스티커',
			'뱃지',
			'스마트폰 케이스'
		],
		links: {
			googleMaps:
				'https://www.google.com/maps/place/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EC%9E%A1%ED%99%94%EC%A0%90/data=!3m1!4b1!4m4!3m3!1s0x357c98ce4874f78b:0x478d0322b540d842!16s%2Fg%2F11k3n7v1j0',
			naverMap: NAVER_PLACE_URLS['musclecat-japhwajeom'],
			onlineStore: 'https://smartstore.naver.com/musclecat',
			instagram: 'https://www.instagram.com/musclecat_mart'
		}
	},
	{
		id: 'musclecat-rocknroll',
		name: '근육고양이롹앤롤',
		alternateName: ['근육고양이 롹앤롤', '근육고양이 락앤롤', 'Muscle Cat Rock and Roll'],
		tagline: '고양이와 락(ROCK)이 만나는 홍대·상수 음악 굿즈샵',
		description:
			'근육고양이롹앤롤은 서울 마포구 서교동 어울마당로, 홍대입구역과 상수역 사이에 있는 24시간 무인 소품샵입니다. 고양이 밴드 컨셉으로 기타 피크, 피크꽂이 키링, 키링, 엽서, 스티커 등 음악과 고양이를 주제로 한 수제 굿즈를 판매합니다. 매장 BGM 플레이리스트와 함께 구경하는 재미가 있어 홍대·상수 놀만한곳을 찾는 분들에게 색다른 즐거움을 주는 무인샵입니다.',
		category: '소품샵 · 선물 가게',
		address: '서울특별시 마포구 어울마당로 35 1층',
		addressParts: {
			streetAddress: '어울마당로 35 1층',
			postalCode: '04048',
			addressLocality: '마포구',
			addressRegion: '서울특별시',
			addressCountry: 'KR'
		},
		// Building-level geocoding reference: OpenStreetMap (ODbL), address search.
		coordinates: { latitude: 37.54853, longitude: 126.9201251 },
		area: '서교동 · 홍대–상수 어울마당로',
		telephone: '010-8315-1379',
		hours: '24시간 영업 · 연중무휴 (무인매장)',
		hoursNote: '무인매장이며, 사장이 수시로 매장을 방문합니다.',
		priceRange: '₩',
		naverReviews: { total: 5, visitor: 0, blog: 5 },
		reviewKeywords: [
			'고양이 밴드 컨셉',
			'음악인들의 굿즈샵',
			'재밌는 소품샵',
			'착한 가격',
			'귀여운 키링·굿즈'
		],
		products: [
			'기타 피크',
			'피크꽂이 키링',
			'키링',
			'봉제인형 키링',
			'티셔츠',
			'에코백',
			'파우치',
			'엽서',
			'스티커',
			'컵받침'
		],
		links: {
			googleMaps:
				'https://www.google.com/maps/place/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EB%A1%B9%EC%95%A4%EB%A1%A4/data=!3m1!4b1!4m4!3m3!1s0x357c99be421c18f3:0x7e3e3ba558708bf9!16s%2Fg%2F11z_63gq_p',
			naverMap: NAVER_PLACE_URLS['musclecat-rocknroll'],
			onlineStore: 'https://smartstore.naver.com/musclecat',
			instagram: 'https://www.instagram.com/musclecat_mart'
		}
	}
];

export const faqs = [
	{
		question: '근육고양이잡화점과 근육고양이롹앤롤은 어디에 있나요?',
		answer:
			'두 매장 모두 서울 마포구 홍대·상수 지역에 있습니다. 근육고양이잡화점은 서울특별시 마포구 독막로15길 19 1층(상수동, 6호선 상수역 인근), 근육고양이롹앤롤은 서울특별시 마포구 어울마당로 35 1층(서교동, 홍대–상수 어울마당로)에 있습니다.'
	},
	{
		question: '홍대·상수 소품샵 투어나 놀만한곳 코스로 두 매장을 함께 들를 수 있나요?',
		answer:
			'네, 근육고양이잡화점과 근육고양이롹앤롤은 도보 약 2~3분(약 200m) 거리에 있어 함께 둘러보기 좋습니다. 상수역에서 시작해 어울마당로를 따라 홍대입구역 방면으로 이어지는 홍대·상수 소품샵 투어 및 데이트 코스로 방문하기 알맞으며, 매장 플레이리스트 감상과 눈치 보지 않는 24시간 심야 구경을 즐길 수 있습니다.'
	},
	{
		question: '영업시간은 어떻게 되나요?',
		answer:
			'두 매장 모두 24시간 연중무휴로 운영되는 무인매장입니다. 늦은 밤이나 이른 아침에도 방문할 수 있으며, 결제는 매장 내 키오스크에서 카드로 할 수 있습니다.'
	},
	{
		question: '무엇을 파는 가게인가요?',
		answer:
			'고양이와 운동, 음악을 주제로 자체 제작한 굿즈를 판매하는 소품샵입니다. 오버핏·크롭 티셔츠, 키링, 봉제인형 키링, 에코백, 파우치, 컵받침, 엽서, 스티커, 기타 피크와 피크꽂이 등을 취급합니다.'
	},
	{
		question: '두 매장의 차이는 무엇인가요?',
		answer:
			'근육고양이잡화점은 고양이와 운동(헬스) 테마의 굿즈가 중심이고, 근육고양이롹앤롤은 고양이 밴드와 락 음악 테마로 기타 피크, 피크꽂이 등 음악 관련 굿즈가 강점입니다. 두 매장 모두 24시간 무인으로 운영됩니다.'
	},
	{
		question: '온라인에서도 구매할 수 있나요?',
		answer:
			'네, 네이버 스마트스토어(smartstore.naver.com/musclecat)에서 온라인으로 구매할 수 있습니다. 신상품과 매장 소식은 인스타그램 @musclecat_mart에서 확인할 수 있습니다.'
	},
	{
		question: '방문자들은 어떤 점을 좋아하나요?',
		answer:
			'네이버 지도 리뷰에서 근육고양이잡화점은 특색 있는 제품과 다양한 상품, 좋은 가성비가 자주 언급됩니다(방문자 리뷰 68개, 블로그 리뷰 130개). 근육고양이롹앤롤은 고양이 밴드 콘셉트와 음악 굿즈가 특징이며 네이버 블로그 리뷰가 등록되어 있습니다.'
	}
];

// 기존 한국어 페이지에서도 매장 정보와 FAQ를 그대로 사용할 수 있도록 공유한다.
export const locales = {
	ko: {
		lang: 'ko',
		hreflang: 'ko',
		ogLocale: 'ko_KR',
		path: '/',
		label: '한국어',
		title: '근육고양이잡화점 | 홍대·상수 24시간 무인 소품샵 근육고양이잡화점·근육고양이롹앤롤',
		description:
			'홍대·상수 소품샵 투어 및 놀만한곳 추천! 근육고양이잡화점는 상수역·홍대입구역 인근에서 24시간 무인 소품샵 근육고양이잡화점(독막로15길 19)과 근육고양이롹앤롤(어울마당로 35)을 운영하며 고양이·운동·음악 테마 자체 제작 굿즈를 판매합니다.',
		siteDescription: site.description,
		keywords:
			'홍대 소품샵, 상수 소품샵, 홍대 놀만한곳, 상수 놀만한곳, 홍대 소품점, 24시간 무인 소품샵, 근육고양이잡화점, 근육고양이롹앤롤, 근육고양이잡화점',
		ui: {
			home: '근육고양이잡화점 홈',
			navStores: '매장 둘러보기',
			navFaq: '자주 묻는 질문',
			heroEyebrow: 'HONGDAE · SANGSU · OPEN 24 HOURS',
			heroTitle: ['홍대·상수, 고양이와 운동과', '락앤롤이 있는 소품샵.'],
			heroDescription:
				'근육고양이잡화점은 서울 마포구 홍대·상수에서 도보 2~3분 거리의 24시간 무인 소품샵 두 곳, 근육고양이잡화점과 근육고양이롹앤롤을 운영합니다. 홍대·상수 소품샵 투어 코스로 들러 고양이와 운동, 음악을 주제로 자체 제작한 굿즈를 만나보세요.',
			heroButton: '매장 둘러보기',
			ticker: ['24시간 무인 소품샵', '홍대 · 상수 놀만한곳', 'MUSCLECAT MART'],
			storesTitle: '우리의 매장을 소개해요',
			storesIntro:
				'홍대·상수에 있는 두 매장 모두 도보 2~3분 거리에 있으며, 24시간 연중무휴 무인으로 운영돼요.',
			faqTitle: '자주 묻는 질문',
			address: '주소',
			hours: '영업시간',
			phone: '전화',
			rating: '네이버 리뷰',
			naverText: (store) =>
				store.naverReviews.total >= 10
					? `네이버 지도 리뷰 ${store.naverReviews.total}개` +
					(store.naverReviews.visitor
						? ` (방문자 ${store.naverReviews.visitor} · 블로그 ${store.naverReviews.blog})`
						: '')
					: '네이버 지도 · 블로그 리뷰 등록',
			reviewKeywordsLabel: '방문자 리뷰 키워드',
			products: '판매 상품',
			links: {
				googleMaps: 'Google 지도에서 보기 ↗',
				naverMap: '네이버 지도에서 보기 ↗',
				onlineStore: '온라인 스토어 ↗',
				instagram: '인스타그램 @musclecat_mart ↗'
			},
			footerNote: '24시간 연중무휴 무인매장'
		},
		stores: Object.fromEntries(
			stores.map((store) => [
				store.id,
				{
					displayName: store.name,
					alternateName: store.alternateName,
					area: store.area,
					tagline: store.tagline,
					description: store.description,
					hours: store.hours,
					hoursNote: store.hoursNote,
					reviewKeywords: store.reviewKeywords,
					products: store.products
				}
			])
		),
		faqs
	},
	en: {
		lang: 'en',
		hreflang: 'en',
		ogLocale: 'en_US',
		path: '/en/',
		label: 'English',
		title: 'MuscleCatMart | 24-Hour Cat Gift Shops & Things to Do in Hongdae & Sangsu, Seoul',
		description:
			'Looking for unique gift shops and things to do in Hongdae & Sangsu, Seoul? MuscleCatMart runs two 24-hour unmanned souvenir shops a 2-minute walk apart: Muscle Cat General Store (19, Dongmak-ro 15-gil) and Muscle Cat Rock and Roll (35, Eoulmadang-ro).',
		siteDescription:
			'MuscleCatMart is a Seoul brand running two 24-hour unmanned gift shops within a 2-to-3-minute walk in Hongdae and Sangsu: Muscle Cat General Store and Muscle Cat Rock and Roll. It sells original goods themed around cats, fitness and music.',
		keywords:
			'Hongdae gift shop, Sangsu souvenir shop, things to do in Hongdae, 24 hour shop Seoul, cat goods Seoul, Muscle Cat General Store, Muscle Cat Rock and Roll',
		ui: {
			home: 'MuscleCatMart home',
			navStores: 'Our stores',
			navFaq: 'FAQ',
			heroEyebrow: 'HONGDAE · SANGSU · OPEN 24 HOURS',
			heroTitle: ['Cat, gym and rock & roll', 'gift shops in Hongdae, Seoul.'],
			heroDescription:
				'MuscleCatMart runs two 24-hour unmanned souvenir shops a 2-to-3-minute walk apart in Hongdae and Sangsu, Seoul — Muscle Cat General Store and Muscle Cat Rock and Roll. Stop by on your Hongdae–Sangsu walking tour any time of day or night.',
			heroButton: 'Explore our stores',
			ticker: ['OPEN 24 HOURS', 'HONGDAE · SANGSU · SEOUL', 'MUSCLECAT MART'],
			storesTitle: 'Meet our stores',
			storesIntro:
				'Located a 2-to-3-minute walk apart in Hongdae–Sangsu, both stores are unmanned and open 24 hours every day.',
			faqTitle: 'Frequently asked questions',
			address: 'Address',
			hours: 'Hours',
			phone: 'Phone',
			rating: 'Naver reviews',
			naverText: (store) =>
				store.naverReviews.total >= 10
					? `${store.naverReviews.total} reviews on Naver Map` +
					(store.naverReviews.visitor
						? ` (${store.naverReviews.visitor} visitor · ${store.naverReviews.blog} blog)`
						: '')
					: 'Featured on Naver Map & Blog reviews',
			reviewKeywordsLabel: 'Visitor review keywords',
			products: 'What we sell',
			links: {
				googleMaps: 'View on Google Maps ↗',
				naverMap: 'View on Naver Map ↗',
				onlineStore: 'Online store ↗',
				instagram: 'Instagram @musclecat_mart ↗'
			},
			footerNote: 'Unmanned stores, open 24 hours every day'
		},
		stores: {
			'musclecat-japhwajeom': {
				displayName: 'Muscle Cat General Store (근육고양이잡화점)',
				alternateName: ['근육고양이잡화점', '근육고양이 잡화점'],
				area: 'Sangsu-dong · near Sangsu Station',
				tagline: 'A 24-hour unmanned gift shop full of cats and gym humor',
				description:
					'Muscle Cat General Store is a 24-hour unmanned souvenir shop in Sangsu-dong, Mapo-gu, Seoul, near Sangsu Station (Line 6). It sells original T-shirts, keyrings, eco bags, pouches, coasters, postcards and stickers themed around cats and fitness. The owner has “disappeared”, so you can browse slowly without any pressure. Address in Korean for maps and taxis: 서울특별시 마포구 독막로15길 19 1층.',
				hours: 'Open 24 hours, every day (unmanned store)',
				hoursNote: 'The owner is usually around on weekday evenings and weekends.',
				reviewKeywords: ['Unique products', 'Wide variety', 'Cute goods', 'Good quality', 'Great value'],
				products: [
					'Oversized T-shirts',
					'Crop T-shirts',
					'Keyrings',
					'Plush keyrings',
					'Eco bags',
					'Pouches',
					'Coasters',
					'Postcards',
					'Stickers',
					'Badges',
					'Phone cases'
				]
			},
			'musclecat-rocknroll': {
				displayName: 'Muscle Cat Rock and Roll (근육고양이롹앤롤)',
				alternateName: ['근육고양이롹앤롤', '근육고양이 롹앤롤', '근육고양이 락앤롤'],
				area: 'Seogyo-dong · Eoulmadang-ro, between Hongdae and Sangsu',
				tagline: 'Where cats meet rock music: a music goods shop',
				description:
					'Muscle Cat Rock and Roll is a 24-hour unmanned souvenir shop on Eoulmadang-ro in Seogyo-dong, Mapo-gu, Seoul, between Hongdae and Sangsu. Built around a cat-band concept, it sells handmade music-and-cat goods such as guitar picks, pick-holder keyrings, keyrings, postcards and stickers, with an in-store playlist to browse to. Address in Korean for maps and taxis: 서울특별시 마포구 어울마당로 35 1층.',
				hours: 'Open 24 hours, every day (unmanned store)',
				hoursNote: 'Unmanned store; the owner drops by from time to time.',
				reviewKeywords: [
					'Cat band concept',
					'Goods shop for musicians',
					'Fun souvenir shop',
					'Friendly prices',
					'Cute keyrings & goods'
				],
				products: [
					'Guitar picks',
					'Pick-holder keyrings',
					'Keyrings',
					'Plush keyrings',
					'T-shirts',
					'Eco bags',
					'Pouches',
					'Postcards',
					'Stickers',
					'Coasters'
				]
			}
		},
		faqs: [
			{
				question: 'Where are Muscle Cat General Store and Muscle Cat Rock and Roll?',
				answer:
					'Both stores are in the Hongdae–Sangsu area of Mapo-gu, Seoul. Muscle Cat General Store is at 19, Dongmak-ro 15-gil, 1F, Sangsu-dong (near Sangsu Station), and Muscle Cat Rock and Roll is at 35, Eoulmadang-ro, 1F, Seogyo-dong.'
			},
			{
				question: 'Can we visit both stores together as a Hongdae–Sangsu gift shop tour?',
				answer:
					'Yes. Muscle Cat General Store and Muscle Cat Rock and Roll are about a 2-to-3-minute walk (around 200 meters) apart. They fit naturally into a walking gift-shop and date itinerary between Sangsu Station and Hongdae, with in-store music playlists and pressure-free 24-hour browsing.'
			},
			{
				question: 'What are the opening hours?',
				answer:
					'Both stores are unmanned and open 24 hours a day, every day of the year. You can visit late at night or early in the morning, and pay by card at the in-store kiosk.'
			},
			{
				question: 'What do the stores sell?',
				answer:
					'They are souvenir shops selling original goods themed around cats, fitness and music: oversized and crop T-shirts, keyrings, plush keyrings, eco bags, pouches, coasters, postcards, stickers, guitar picks and pick holders.'
			},
			{
				question: 'What is the difference between the two stores?',
				answer:
					'Muscle Cat General Store focuses on cat-and-gym themed goods, while Muscle Cat Rock and Roll is built around a cat band and rock music, with guitar picks, pick holders and other music goods. Both are unmanned and open 24 hours.'
			},
			{
				question: 'Can I buy online?',
				answer:
					'Yes, through the Naver Smart Store (smartstore.naver.com/musclecat). New arrivals and store news are posted on Instagram @musclecat_mart.'
			},
			{
				question: 'What do visitors like about the stores?',
				answer:
					'Naver Map reviews of Muscle Cat General Store often mention its distinctive products, variety and value for money (68 visitor reviews and 130 blog reviews). Muscle Cat Rock and Roll stands out for its cat-band concept and music goods, with Naver blog reviews available.'
			}
		]
	},
	ja: {
		lang: 'ja',
		hreflang: 'ja',
		ogLocale: 'ja_JP',
		path: '/ja/',
		label: '日本語',
		title: 'マッスルキャットマート | 弘大・上水の24時間無人雑貨店・観光スポット ソウル',
		description:
			'ソウル・弘大と上水の雑貨屋巡りにおすすめ！マッスルキャットマートは徒歩2〜3分の距離で24時間無人雑貨店「筋肉猫雑貨店（독막로15길 19）」と「筋肉猫ロックンロール（어울마당로 35）」を運営し、猫・筋トレ・音楽テーマのオリジナルグッズを販売しています。',
		siteDescription:
			'マッスルキャットマートは、ソウル・弘大と上水で徒歩2〜3分の距離にある24時間無人雑貨店「筋肉猫雑貨店」と「筋肉猫ロックンロール」を運営するブランドです。猫と筋トレ、音楽をテーマにしたオリジナルグッズを販売しています。',
		keywords:
			'弘大 雑貨屋, 上水 雑貨屋, ソウル 24時間 雑貨店, 弘大 観光スポット, 猫グッズ ソウル, 筋肉猫雑貨店, 筋肉猫ロックンロール',
		ui: {
			home: 'マッスルキャットマート ホーム',
			navStores: '店舗を見る',
			navFaq: 'よくある質問',
			heroEyebrow: 'HONGDAE · SANGSU · OPEN 24 HOURS',
			heroTitle: ['弘大・上水、猫と筋トレと', 'ロックンロールの雑貨店。'],
			heroDescription:
				'マッスルキャットマートはソウル・麻浦区の弘大と上水で、徒歩約2〜3分の距離にある24時間無人雑貨店「筋肉猫雑貨店」と「筋肉猫ロックンロール」の2店舗を運営しています。弘大・上水の雑貨屋巡りコースで、猫と筋トレ、音楽をテーマにしたオリジナルグッズに出会えます。',
			heroButton: '店舗を見る',
			ticker: ['24時間無人雑貨店', '弘大 · 上水 · ソウル', 'MUSCLECAT MART'],
			storesTitle: '店舗のご紹介',
			storesIntro: '弘大・上水の2店舗とも徒歩2〜3分の距離にあり、年中無休24時間の無人店舗です。',
			faqTitle: 'よくある質問',
			address: '住所',
			hours: '営業時間',
			phone: '電話',
			rating: 'NAVERマップのレビュー',
			naverText: (store) =>
				store.naverReviews.total >= 10
					? `NAVERマップ レビュー${store.naverReviews.total}件` +
					(store.naverReviews.visitor
						? `（訪問者${store.naverReviews.visitor}・ブログ${store.naverReviews.blog}）`
						: '')
					: 'NAVERマップ・ブログレビュー掲載',
			reviewKeywordsLabel: '訪問者レビューのキーワード',
			products: '販売商品',
			links: {
				googleMaps: 'Googleマップで見る ↗',
				naverMap: 'NAVERマップで見る ↗',
				onlineStore: 'オンラインストア ↗',
				instagram: 'Instagram @musclecat_mart ↗'
			},
			footerNote: '年中無休24時間の無人店舗'
		},
		stores: {
			'musclecat-japhwajeom': {
				displayName: '筋肉猫雑貨店（근육고양이잡화점）',
				alternateName: ['근육고양이잡화점', '근육고양이 잡화점'],
				area: '上水洞 · 上水駅近く',
				tagline: '筋トレと猫がいっぱいの24時間無人雑貨店',
				description:
					'筋肉猫雑貨店は、ソウル・麻浦区上水洞、上水駅（6号線）近くにある24時間無人雑貨店です。猫と筋トレをテーマに自社制作したTシャツ、キーリング、エコバッグ、ポーチ、コースター、ポストカード、ステッカーなど、強くて可愛いグッズを販売しています。店主が「消えた」無人店舗なので、気兼ねなくゆっくり見て回れます。地図・タクシー用の韓国語住所：서울특별시 마포구 독막로15길 19 1층。',
				hours: '24時間営業 · 年中無休（無人店舗）',
				hoursNote: '店主は主に平日の夜と週末に店舗にいます。',
				reviewKeywords: [
					'個性的な商品が多い',
					'品揃えが豊富',
					'可愛い雑貨が多い',
					'品質が良い',
					'コスパが良い'
				],
				products: [
					'オーバーサイズTシャツ',
					'クロップTシャツ',
					'キーリング',
					'ぬいぐるみキーリング',
					'エコバッグ',
					'ポーチ',
					'コースター',
					'ポストカード',
					'ステッカー',
					'バッジ',
					'スマホケース'
				]
			},
			'musclecat-rocknroll': {
				displayName: '筋肉猫ロックンロール（근육고양이롹앤롤）',
				alternateName: ['근육고양이롹앤롤', '근육고양이 롹앤롤', '근육고양이 락앤롤'],
				area: '西橋洞 · 弘大–上水 オウルマダン路',
				tagline: '猫とロックが出会う音楽グッズ店',
				description:
					'筋肉猫ロックンロールは、ソウル・麻浦区西橋洞のオウルマダン路、弘大と上水の間にある24時間無人雑貨店です。猫バンドをコンセプトに、ギターピック、ピックホルダーキーリング、キーリング、ポストカード、ステッカーなど、音楽と猫をテーマにしたハンドメイドグッズを販売しています。店内プレイリストを聴きながら見て回れる、コンセプトのしっかりした無人店です。地図・タクシー用の韓国語住所：서울특별시 마포구 어울마당로 35 1층。',
				hours: '24時間営業 · 年中無休（無人店舗）',
				hoursNote: '無人店舗で、店主が随時店舗を訪れます。',
				reviewKeywords: [
					'猫バンドのコンセプト',
					'音楽人のためのグッズ店',
					'楽しい雑貨店',
					'お手頃価格',
					'可愛いキーリング・グッズ'
				],
				products: [
					'ギターピック',
					'ピックホルダーキーリング',
					'キーリング',
					'ぬいぐるみキーリング',
					'Tシャツ',
					'エコバッグ',
					'ポーチ',
					'コースター',
					'ポストカード',
					'ステッカー'
				]
			}
		},
		faqs: [
			{
				question: '筋肉猫雑貨店と筋肉猫ロックンロールはどこにありますか？',
				answer:
					'2店舗ともソウル・麻浦区の弘大・上水エリアにあります。筋肉猫雑貨店はソウル特別市麻浦区独幕路15ギル19 1階（上水洞、上水駅近く）、筋肉猫ロックンロールはソウル特別市麻浦区オウルマダン路35 1階（西橋洞）にあります。'
			},
			{
				question: '弘大・上水の雑貨屋巡りコースとして2店舗を一緒に回れますか？',
				answer:
					'はい、筋肉猫雑貨店と筋肉猫ロックンロールは徒歩約2〜3分（約200m）の距離にあり、まとめて立ち寄れます。上水駅からオウルマダン路を通って弘大入口駅方面へ歩く雑貨屋巡りやデートコースにぴったりで、店内プレイリストを聴きながら24時間いつでも気兼ねなく楽しめます。'
			},
			{
				question: '営業時間はどうなっていますか？',
				answer:
					'2店舗とも年中無休24時間営業の無人店舗です。深夜や早朝でも訪問でき、支払いは店内キオスクでカード決済ができます。'
			},
			{
				question: '何を売っているお店ですか？',
				answer:
					'猫と筋トレ、音楽をテーマに自社制作したグッズを販売する雑貨店です。オーバーサイズ・クロップTシャツ、キーリング、ぬいぐるみキーリング、エコバッグ、ポーチ、コースター、ポストカード、ステッカー、ギターピックとピックホルダーなどを取り扱っています。'
			},
			{
				question: '2店舗の違いは何ですか？',
				answer:
					'筋肉猫雑貨店は猫と筋トレテーマのグッズが中心で、筋肉猫ロックンロールは猫バンドとロック音楽がテーマで、ギターピックやピックホルダーなど音楽関連グッズが強みです。2店舗とも24時間無人で運営されています。'
			},
			{
				question: 'オンラインでも購入できますか？',
				answer:
					'はい、NAVERスマートストア（smartstore.naver.com/musclecat）でオンライン購入できます。新商品や店舗のお知らせはInstagram @musclecat_martで確認できます。'
			},
			{
				question: '訪問者はどんな点を気に入っていますか？',
				answer:
					'NAVERマップのレビューでは、筋肉猫雑貨店は個性的な商品、品揃えの豊富さ、コストパフォーマンスがよく話題になります（訪問者レビュー68件、ブログレビュー130件）。筋肉猫ロックンロールは猫バンドのコンセプトと音楽グッズが特徴で、NAVERブログレビューも掲載されています。'
			}
		]
	}
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const localeList = Object.values(locales);

export function localeUrl(locale) {
	return `${SITE_URL}${locale.path === '/' ? '/' : locale.path}`;
}

export function createStoreJsonLd(store, locale = locales.ko) {
	if (typeof locale === 'number') locale = locales.ko;
	const text = locale.stores[store.id];
	return {
		'@context': 'https://schema.org',
		'@type': 'Store',
		'@id': `${SITE_URL}/#${store.id}`,
		name: text.displayName,
		alternateName: text.alternateName,
		slogan: text.tagline,
		description: text.description,
		url: `${localeUrl(locale)}#${store.id}`,
		telephone: `+82-${store.telephone.replace(/^0/, '')}`,
		priceRange: store.priceRange,
		currenciesAccepted: 'KRW',
		paymentAccepted: 'Credit Card, Kiosk',
		publicAccess: true,
		isAccessibleForFree: true,
		address: { '@type': 'PostalAddress', ...store.addressParts },
		geo: {
			'@type': 'GeoCoordinates',
			latitude: store.coordinates.latitude,
			longitude: store.coordinates.longitude
		},
		hasMap: store.links.googleMaps,
		openingHoursSpecification: {
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: DAYS,
			opens: '00:00',
			closes: '23:59'
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: text.products.join(', '),
			itemListElement: text.products.map((name) => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Product', name }
			}))
		},
		parentOrganization: { '@id': `${SITE_URL}/#organization` },
		...(OG_IMAGE_ENABLED ? { image: OG_IMAGE_URL } : {}),
		sameAs: [store.links.googleMaps, store.links.naverMap, store.links.onlineStore, store.links.instagram]
	};
}

export function createSiteJsonLd(locale = locales.ko) {
	return [
		{
			'@context': 'https://schema.org',
			'@type': 'Organization',
			'@id': `${SITE_URL}/#organization`,
			name: site.name,
			alternateName: site.alternateName,
			url: `${SITE_URL}/`,
			description: locale.siteDescription,
			knowsAbout: site.knowsAbout,
			email: site.email,
			...(OG_IMAGE_ENABLED ? { logo: OG_IMAGE_URL } : {}),
			sameAs: site.sameAs,
			department: stores.map((store) => ({ '@id': `${SITE_URL}/#${store.id}` }))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			name: site.name,
			url: localeUrl(locale),
			inLanguage: locale.lang,
			keywords: locale.keywords,
			publisher: { '@id': `${SITE_URL}/#organization` }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: locale.ui.storesTitle,
			itemListElement: stores.map((store, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				item: { '@id': `${SITE_URL}/#${store.id}`, name: locale.stores[store.id].displayName }
			}))
		}
	];
}

export function createFaqJsonLd(locale = locales.ko) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		inLanguage: locale.lang,
		mainEntity: locale.faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: { '@type': 'Answer', text: faq.answer }
		}))
	};
}

export function createPageJsonLd(locale = locales.ko) {
	const graph = [
		...createSiteJsonLd(locale),
		...stores.map((store) => createStoreJsonLd(store, locale)),
		createFaqJsonLd(locale)
	];

	return {
		'@context': 'https://schema.org',
		'@graph': graph.map((node) =>
			Object.fromEntries(Object.entries(node).filter(([key]) => key !== '@context'))
		)
	};
}

export function serializeJsonLd(data) {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}