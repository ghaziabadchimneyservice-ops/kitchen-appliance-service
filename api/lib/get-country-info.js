/* =========================================
   KITCHEN APPLIANCE SERVICE
   REQUEST COUNTRY INFORMATION
========================================= */

export function getCountryInfo(req) {
    const country = req.headers["x-vercel-ip-country"] || null;

    const region = req.headers["x-vercel-ip-country-region"] || null;

    const city = req.headers["x-vercel-ip-city"] || null;

    const timezone = req.headers["x-vercel-ip-timezone"] || null;

    return {
        country: country || "unknown",
        region: region || "unknown",
        city: city || "unknown",
        timezone: timezone || "unknown",
        source: "vercel_geolocation_headers"
    };
}
