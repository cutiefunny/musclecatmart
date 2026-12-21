import { SITE_URL, serializeJsonLd, site, stores } from './stores.js';

export const CUSTOM_PATH = '/custom/';
export const CUSTOM_URL = `${SITE_URL}${CUSTOM_PATH}`;

// 주문 앱 배포 후 실제 URL로 교체하세요.
export const CUSTOM_ORDER_APP_URL = 'https://musclecatti.vercel.app/';

export const customHero = {
	eyebrow: 'CUSTOM GOODS · HONGDAE',
	title: '홍대 로컬 굿즈 주문제작',
	subtitle: '1장부터 100장까지 소량 맞춤 티셔츠 프린팅',
	description:
		'근육고양이잡화점은 자체 디자인 티셔츠를 직접 프린팅해 홍대·상수 두 매장에서 판매하는 디자인 제조업 브랜드입니다. 자체 굿즈를 제작해 온 디자인 역량과 제작 장비로 홍대·상수·합정 인근 카페, 소품샵, 밴드·공연장의 소량 맞춤 굿즈를 제작합니다. 완성품은 택배비 없이 빠르면 당일에 사장이 직배송합니다.',
	ctaLabel: '주문 앱에서 견적·주문하기',
	ctaDiscountNote: '거래처 사장님으로 등록되면 10% 할인이 적용됩니다.',
	ctaPendingNote:
		'주문 앱 준비 중 · 전화 010-8315-1379 · 이메일 cutiefunny@naver.com으로 먼저 문의해 주세요.'
};

export const customFeatures = [
	{
		title: '쇼룸에서 원단·퀄리티 직접 확인',
		description:
			'주문 전 상수동·서교동 쇼룸에 방문해 실제 판매 중인 자체 디자인 티셔츠의 원단 두께, 핏, 프린팅 퀄리티를 직접 눈으로 보고 만져볼 수 있습니다.'
	},
	{
		title: '빠르면 당일 제작 및 직배송',
		description:
			'홍대·상수·합정 인근 매장이라면 일정과 수량에 따라 빠르면 당일 제작 후 직배송까지 지원해 급한 오픈·공연·팝업 일정에도 대응할 수 있습니다.'
	},
	{
		title: '1장부터 100장까지 소량 맞춤',
		description:
			'대량 발주 부담 없이 최소 1장 샘플 제작부터 최대 100장 소량 굿즈까지 매장 규모와 이벤트에 맞춰 유연하게 주문할 수 있습니다.'
	}
];

export const customPriceTiers = ['1~10장', '11~50장', '50~100장'];

export const customPricing = [
	{
		name: '쿨론티 (운동복)',
		price: 11000,
		priceFormatted: {
			'1~10장': '15,000원',
			'11~50장': '13,000원',
			'50~100장': '11,000원'
		},
		note: '가볍고 통기성 좋은 기능성 원단'
	},
	{
		name: '특양면 오버핏 티셔츠',
		price: 14000,
		priceFormatted: {
			'1~10장': '18,000원',
			'11~50장': '16,000원',
			'50~100장': '14,000원'
		},
		note: '탄탄한 두께감과 여유 있는 실루엣'
	},
	{
		name: '특양면 일반핏 티셔츠',
		price: 13000,
		priceFormatted: {
			'1~10장': '17,000원',
			'11~50장': '15,000원',
			'50~100장': '13,000원'
		},
		note: '데일리로 입기 좋은 스탠다드 핏'
	},
	{
		name: '특양면 맨투맨 티셔츠',
		price: 17000,
		priceFormatted: {
			'1~10장': '21,000원',
			'11~50장': '19,000원',
			'50~100장': '17,000원'
		},
		note: '간절기·겨울용 탄탄한 특양면 스웨트'
	},
	{
		name: '특양면 후드티셔츠',
		price: 19000,
		priceFormatted: {
			'1~10장': '23,000원',
			'11~50장': '21,000원',
			'50~100장': '19,000원'
		},
		note: '묵직한 핏의 특양면 후드'
	}
];

export const customPrintOptionNote = '양면 인쇄 시 +2,000원 추가. 세금계산서 발행 시 VAT 별도';

export const customShowcases = [
	{
		storeName: stores[0].name,
		area: '상수동 쇼룸 · 독막로15길 19',
		description: '고양이와 운동(헬스) 테마의 자체 디자인 오버핏·크롭 티셔츠를 직접 프린팅해 상시 판매 중입니다.'
	},
	{
		storeName: stores[1].name,
		area: '서교동 쇼룸 · 어울마당로 35',
		description: '고양이 밴드와 락 음악 테마의 자체 디자인 티셔츠와 음악 굿즈를 직접 제작해 전시·판매 중입니다.'
	}
];

export const customFaqs = [
	{
		question: '최소 주문 수량은 몇 장부터인가요?',
		answer: '최소 1장부터 주문할 수 있습니다. 1장 샘플 확인용 제작도 가능합니다.'
	},
	{
		question: '최대 주문 수량은 몇 장까지 가능한가요?',
		answer: '소량 맞춤 전문으로 최대 100장까지 주문제작을 받고 있습니다.'
	},
	{
		question: '양면 인쇄 시 추가 비용이 있나요?',
		answer: '네, 모든 품목은 단면 인쇄 기준 가격이며 양면 인쇄 시 장당 2,000원이 추가됩니다.'
	},
	{
		question: '제작 납기는 얼마나 걸리나요?',
		answer: '디자인 확정 및 일정에 따라 빠르면 당일 제작이 가능하며, 홍대·상수·합정 인근 매장은 직배송도 가능합니다.'
	},
	{
		question: '주문 전 원단과 퀄리티를 직접 볼 수 있는 쇼룸은 어디에 있나요?',
		answer:
			'서울 마포구 상수동 독막로15길 19 1층(근육고양이잡화점)과 서교동 어울마당로 35 1층(근육고양이롹앤롤) 두 곳에서 자체 제작 티셔츠 실물을 확인할 수 있습니다. 두 매장은 24시간 무인으로 운영되며, 상담이 필요한 경우 사전 문의를 권장합니다.'
	},
	{
		question: '디자인 파일은 어떻게 준비하면 되나요?',
		answer:
			'투명 배경의 고해상도 이미지 파일(PNG)로 준비해 주시면 됩니다.'
	}
];

export function createCustomPageJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Service',
				'@id': `${CUSTOM_URL}#service`,
				name: '굿즈 주문제작',
				serviceType: '소량 맞춤 티셔츠 프린팅 및 굿즈 주문제작',
				description: customHero.description,
				url: CUSTOM_URL,
				provider: {
					'@type': 'Organization',
					'@id': `${SITE_URL}/#organization`,
					name: site.name,
					url: `${SITE_URL}/`
				},
				areaServed: [
					{ '@type': 'Place', name: '서울 마포구 홍대' },
					{ '@type': 'Place', name: '서울 마포구 상수' },
					{ '@type': 'Place', name: '서울 마포구 합정' }
				],
				offers: customPricing.map((item) => ({
					'@type': 'Offer',
					name: `${item.name} (단면 인쇄 기준)`,
					price: item.price,
					priceCurrency: 'KRW',
					availability: 'https://schema.org/InStock',
					url: CUSTOM_URL
				}))
			},
			{
				'@type': 'FAQPage',
				'@id': `${CUSTOM_URL}#faq`,
				mainEntity: customFaqs.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer
					}
				}))
			}
		]
	};
}

export { serializeJsonLd };

