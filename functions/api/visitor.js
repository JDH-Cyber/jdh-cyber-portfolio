// Cloudflare Pages Function: GET /api/visitor
// Returns only what the visitor's own request already carries (IP, network, country)
// so the site can show "this visit, as a log event". Nothing is logged or stored.
export async function onRequestGet({ request }) {
  const cf = request.cf || {};
  const body = {
    ip: request.headers.get('CF-Connecting-IP') || '',
    asn: cf.asn || null,
    org: cf.asOrganization || '',
    country: cf.country || ''
  };
  return new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    }
  });
}
