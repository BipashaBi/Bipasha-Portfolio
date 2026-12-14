// Cloudflare supplies approximate IP geolocation on the incoming request.
// Send only the three fields the introduction needs. Never share cached replies.
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/location') {
      return env.ASSETS.fetch(request);
    }
    const {city, country, timezone} = request.cf || {};
    return Response.json({
      city: city || null,
      country: country || null,
      timeZone: timezone || null
    }, {headers: {'Cache-Control': 'private, no-store'}});
  }
};
