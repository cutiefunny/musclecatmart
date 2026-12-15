// Set the document language during SSR and prerendering, including under a base path.
export async function handle({ event, resolve }) {
	const lang = event.route.id === '/en' ? 'en' : event.route.id === '/ja' ? 'ja' : 'ko';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="ko"', `<html lang="${lang}"`)
	});
}