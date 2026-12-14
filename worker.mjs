export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/location") {
      const cf = request.cf || {};

      return Response.json({
        city: cf.city || null,
        country: cf.country || null,
        timeZone: cf.timezone || null
      }, {
        headers: {
          "Cache-Control": "private, no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};