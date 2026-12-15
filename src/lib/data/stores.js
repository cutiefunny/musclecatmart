/**
 * 매장 정보가 확정되면 아래 배열에 추가합니다.
 * @type {Array<{ name: string, description: string, url: string, address?: string }>}
 */
export const stores = [];

/** @param {typeof stores[number]} store */
export function createStoreJsonLd(store) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Store',
		name: store.name,
		description: store.description,
		url: store.url,
		...(store.address ? { address: { '@type': 'PostalAddress', streetAddress: store.address } } : {})
	};
}

/** JSON-LD를 script 요소 안에 안전하게 삽입할 수 있도록 직렬화합니다. */
export function serializeJsonLd(value) {
	return JSON.stringify(value).replace(/</g, '\\u003c');
}