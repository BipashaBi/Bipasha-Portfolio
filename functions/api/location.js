export function onRequestGet({ request }) {
  const cf = request.cf || {};

  const location = {
    city: cf.city || "",
    country: cf.country || "",
    timeZone: cf.timezone || ""
  };

  return Response.json(location, {
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "CDN-Cache-Control": "no-store"
    }
  });
}