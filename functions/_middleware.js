export async function onRequest(context) {
  const url = new URL(context.request.url);
  const country = context.request.cf?.country || context.request.headers.get('CF-IPCountry');
  const requestedLanguage = url.searchParams.get('lang');

  if (country === 'GR' && requestedLanguage !== 'en' && (url.pathname === '/' || url.pathname === '/index.html')) {
    return Response.redirect(`${url.origin}/el/`, 302);
  }

  return context.next();
}
