/* =========================================
   KITCHEN APPLIANCE SERVICE
   REFERRER INFORMATION
========================================= */

export function getReferrerInfo(req) {

    const referrer = req.headers.referer || "";

    if (!referrer) {
        return {
            referrer: "none",
            hostname: "none",
            source: "direct_or_unknown"
        };
    }

    try {
        const url = new URL(referrer);
        const hostname = url.hostname.toLowerCase();

        let source = "other";

        if (
            hostname === "google.com" ||
            hostname.endsWith(".google.com")
        ) {
            source = "google";
        } else if (
            hostname === "bing.com" ||
            hostname.endsWith(".bing.com")
        ) {
            source = "bing";
        } else if (
            hostname === "facebook.com" ||
            hostname.endsWith(".facebook.com")
        ) {
            source = "facebook";
        }

        return {
            referrer: url.origin,
            hostname,
            source
        };

    } catch {
        return {
            referrer: "invalid",
            hostname: "unknown",
            source: "unknown"
        };
    }
}
