/** Sends visitors at the root to the language their browser asks for first, English otherwise. */
export function onRequest({ request }) {
  const header = request.headers.get('Accept-Language') ?? '';
  const first = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { lang: tag.slice(0, 2), q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ lang, q }) => (lang === 'es' || lang === 'en') && q > 0)
    .sort((a, b) => b.q - a.q)[0];

  const url = new URL(request.url);
  url.pathname = first?.lang === 'es' ? '/es/' : '/en/';
  return new Response(null, {
    status: 302,
    headers: { Location: url.toString(), Vary: 'Accept-Language', 'Cache-Control': 'private, no-store' },
  });
}
