/* =========================================
   KITCHEN APPLIANCE SERVICE
   BOT USER-AGENT CLASSIFIER
========================================= */

export function classifyBot(userAgent = "") {
    const ua = String(userAgent).toLowerCase();

    if (ua.includes("adsbot-google")) {
        return "google_adsbot_candidate";
    }

    if (ua.includes("googlebot")) {
        return "googlebot_candidate";
    }

    if (ua.includes("bingbot")) {
        return "bingbot_candidate";
    }

    if (
        ua.includes("facebookexternalhit") ||
        ua.includes("twitterbot")
    ) {
        return "social_crawler_candidate";
    }

    if (
        ua.includes("bot") ||
        ua.includes("crawler") ||
        ua.includes("spider")
    ) {
        return "other_bot_candidate";
    }

    return "browser_visitor_candidate";
}
