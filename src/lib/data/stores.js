// 머슬캣마트 허브사이트 데이터
// 매장 정보 출처: Google 지도 / 네이버 지도 등록 정보, 인스타그램 @musclecat_mart 프로필
// 최종 확인일: 2026-12-15. 평점·리뷰 수는 바뀔 수 있으므로 주기적으로 갱신할 것.

// TODO: 실제 배포 도메인으로 교체 (canonical, OG, JSON-LD @id에 사용됨)
export const SITE_URL = 'https://musclecat.work';

export const site = {
	name: '머슬캣마트',
	alternateName: 'MUSCLECATMART',
	url: SITE_URL,
	description:
		'머슬캣마트는 서울 홍대·상수에서 24시간 무인 소품샵 근육고양이잡화점과 근육고양이롹앤롤을 운영하는 브랜드입니다. 고양이와 운동, 음악을 주제로 한 자체 제작 굿즈를 판매합니다.',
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
		alternateName: 'Muscle Cat General Store',
		tagline: '운동과 고양이로 가득한 24시간 무인 소품샵',
		description:
			'근육고양이잡화점은 서울 마포구 상수동, 상수역 인근에 있는 24시간 무인 소품샵입니다. 고양이와 운동(헬스)을 주제로 자체 제작한 티셔츠, 키링, 에코백, 파우치, 컵받침, 엽서, 스티커 등 강력하고 귀여운 굿즈를 판매합니다. 사장이 사라진 무인매장이라 눈치 보지 않고 천천히 구경할 수 있습니다.',
		category: '소품샵 · 선물 가게',
		address: '서울특별시 마포구 독막로15길 19 1층',
		addressParts: {
			streetAddress: '독막로15길 19 1층',
			addressLocality: '마포구',
			addressRegion: '서울특별시',
			addressCountry: 'KR'
		},
		area: '상수동 · 상수역 인근',
		// 네이버 지도 안심번호. Google 지도에는 010 번호가 등록돼 있어 통일이 필요함
		telephone: '0507-1497-1379',
		hours: '24시간 영업 · 연중무휴 (무인매장)',
		hoursNote: '사장은 주로 평일 저녁과 주말에 매장에 있습니다.',
		priceRange: '₩',
		rating: { value: 4.5, count: 4, source: 'Google 지도', checkedAt: '2026-12-15' },
		naverReviews: { total: 198, visitor: 68, blog: 130 },
		reviewKeywords: ['특색 있는 제품이 많아요', '상품이 다양해요', '예쁜 소품이 많아요', '품질이 좋아요', '가성비가 좋아요'],
		products: ['오버핏 티셔츠', '크롭 티셔츠', '키링', '봉제인형 키링', '에코백', '파우치', '컵받침', '엽서', '스티커', '뱃지', '스마트폰 케이스'],
		links: {
			googleMaps:
				'https://www.google.com/maps/place/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EC%9E%A1%ED%99%94%EC%A0%90/data=!3m1!4b1!4m4!3m3!1s0x357c98ce4874f78b:0x478d0322b540d842!16s%2Fg%2F11k3n7v1j0',
			naverMap: 'https://map.naver.com/p/search/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EC%9E%A1%ED%99%94%EC%A0%90',
			onlineStore: 'https://smartstore.naver.com/musclecat',
			instagram: 'https://www.instagram.com/musclecat_mart'
		}
	},
	{
		id: 'musclecat-rocknroll',
		name: '근육고양이롹앤롤',
		alternateName: 'Muscle Cat Rock and Roll',
		tagline: '고양이와 락(ROCK)이 만나는 음악 굿즈샵',
		description:
			'근육고양이롹앤롤은 서울 마포구 서교동 어울마당로, 홍대와 상수 사이에 있는 24시간 무인 소품샵입니다. 고양이 밴드 컨셉으로 기타 피크, 피크꽂이 키링, 키링, 엽서, 스티커 등 음악과 고양이를 주제로 한 수제 굿즈를 판매합니다. 매장 플레이리스트와 함께 구경하는 재미가 있는, 컨셉이 확실한 무인샵입니다.',
		category: '소품샵 · 선물 가게',
		address: '서울특별시 마포구 어울마당로 35 1층',
		addressParts: {
			streetAddress: '어울마당로 35 1층',
			addressLocality: '마포구',
			addressRegion: '서울특별시',
			addressCountry: 'KR'
		},
		area: '서교동 · 홍대–상수 어울마당로',
		telephone: '0507-1497-1379',
		hours: '24시간 영업 · 연중무휴 (무인매장)',
		hoursNote: '무인매장이며, 사장이 수시로 매장을 방문합니다.',
		priceRange: '₩',
		rating: { value: 5.0, count: 8, source: 'Google 지도', checkedAt: '2026-12-15' },
		naverReviews: { total: 5, visitor: 0, blog: 5 },
		reviewKeywords: ['고양이 밴드 컨셉', '음악인들의 굿즈샵', '재밌는 소품샵', '착한 가격', '귀여운 키링·굿즈'],
		products: ['기타 피크', '피크꽂이 키링', '키링', '봉제인형 키링', '티셔츠', '에코백', '파우치', '엽서', '스티커', '컵받침'],
		links: {
			googleMaps:
				'https://www.google.com/maps/place/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EB%A1%B9%EC%95%A4%EB%A1%A4/data=!3m1!4b1!4m4!3m3!1s0x357c99be421c18f3:0x7e3e3ba558708bf9!16s%2Fg%2F11z_63gq_p',
			naverMap: 'https://map.naver.com/p/search/%EA%B7%BC%EC%9C%A1%EA%B3%A0%EC%96%91%EC%9D%B4%EB%A1%B9%EC%95%A4%EB%A1%A4',
			onlineStore: 'https://smartstore.naver.com/musclecat',
			instagram: 'https://www.instagram.com/musclecat_mart'
		}
	}
];

export const faqs = [
	{
		question: '근육고양이잡화점과 근육고양이롹앤롤은 어디에 있나요?',
		answer:
			'두 매장 모두 서울 마포구 홍대·상수 지역에 있습니다. 근육고양이잡화점은 서울특별시 마포구 독막로15길 19 1층(상수동, 상수역 인근), 근육고양이롹앤롤은 서울특별시 마포구 어울마당로 35 1층(서교동)에 있습니다.'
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
		question: '방문자 평가는 어떤가요?',
		answer:
			'2026년 12월 15일 기준 Google 지도 평점은 근육고양이잡화점 4.5점(리뷰 4개), 근육고양이롹앤롤 5.0점(리뷰 8개, 전부 5점)입니다. 네이버 지도에서는 근육고양이잡화점에 방문자 리뷰 68개와 블로그 리뷰 130개가 있으며, “특색 있는 제품이 많아요”, “상품이 다양해요”, “가성비가 좋아요” 같은 평가가 많습니다.'
	}
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function createStoreJsonLd(store) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Store',
		'@id': `${SITE_URL}/#${store.id}`,
		name: store.name,
		alternateName: store.alternateName,
		description: store.description,
		url: `${SITE_URL}/#${store.id}`,
		telephone: `+82-${store.telephone.replace(/^0/, '')}`,
		priceRange: store.priceRange,
		currenciesAccepted: 'KRW',
		paymentAccepted: '신용카드',
		address: { '@type': 'PostalAddress', ...store.addressParts },
		// TODO: Google 비즈니스 프로필에서 확인한 위도·경도를 넣으면 geo를 추가할 것
		hasMap: store.links.googleMaps,
		openingHoursSpecification: {
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: DAYS,
			opens: '00:00',
			closes: '23:59'
		},
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: store.rating.value,
			reviewCount: store.rating.count,
			bestRating: 5
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: `${store.name} 판매 상품`,
			itemListElement: store.products.map((name) => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Product', name }
			}))
		},
		parentOrganization: { '@id': `${SITE_URL}/#organization` },
		sameAs: [store.links.googleMaps, store.links.naverMap, store.links.instagram, store.links.onlineStore]
	};
}

export function createSiteJsonLd() {
	return [
		{
			'@context': 'https://schema.org',
			'@type': 'Organization',
			'@id': `${SITE_URL}/#organization`,
			name: site.name,
			alternateName: site.alternateName,
			url: SITE_URL,
			description: site.description,
			email: site.email,
			sameAs: site.sameAs,
			department: stores.map((store) => ({ '@id': `${SITE_URL}/#${store.id}` }))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			name: site.name,
			url: SITE_URL,
			inLanguage: 'ko-KR',
			publisher: { '@id': `${SITE_URL}/#organization` }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: '머슬캣마트 매장 목록',
			itemListElement: stores.map((store, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				item: { '@id': `${SITE_URL}/#${store.id}`, name: store.name }
			}))
		}
	];
}

export function createFaqJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: { '@type': 'Answer', text: faq.answer }
		}))
	};
}

export function serializeJsonLd(data) {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
