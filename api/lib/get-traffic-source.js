/* =========================================
   KITCHEN APPLIANCE SERVICE
   TRAFFIC SOURCE DETECTION
========================================= */

export function getTrafficSource(req) {
    const url = new URL(
        req.url,
        "https://example.com"
    );

    const params = url.searchParams;

    const gclid = params.get("gclid");
    const gbraid = params.get("gbraid");
    const wbraid = params.get("wbraid");

    if (gclid || gbraid || wbraid) {
        return {
            source: "google_ads",
            adClickDetected: true,
            clickIdType: gclid
                ? "gclid"
                : gbraid
                    ? "gbraid"
                    : "wbraid"
        };
    }

    const referrer = req.headers.referer || "";

    if (referrer) {
        try {
            const host = new URL(referrer).hostname;

            if (
                host === "google.com" ||
                host.endsWith(".google.com")
            ) {
                return {
                    source: "google",
                    adClickDetected: false
                };
            }

            if (
                host === "bing.com" ||
                host.endsWith(".bing.com")
            ) {
                return {
                    source: "bing",
                    adClickDetected: false
                };
            }
        } catch {
            // Ignore invalid referrer
        }
    }

    return {
        source: "direct_or_unknown",
        adClickDetected: false
    };
}
