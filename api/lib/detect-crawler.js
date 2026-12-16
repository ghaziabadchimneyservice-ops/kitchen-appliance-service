/* =========================================
   KITCHEN APPLIANCE SERVICE
   MULTI CRAWLER DETECTION
========================================= */

const CRAWLER_PATTERNS = [
    {
        name: "Google AdsBot",
        pattern: /AdsBot-Google/i,
        category: "google_ads"
    },
    {
        name: "Googlebot",
        pattern: /Googlebot/i,
        category: "google_search"
    },
    {
        name: "Google Other",
        pattern: /Google-InspectionTool|GoogleOther/i,
        category: "google_crawler"
    },
    {
        name: "Bingbot",
        pattern: /bingbot/i,
        category: "bing_search"
    },
    {
        name: "YandexBot",
        pattern: /YandexBot/i,
        category: "search_engine"
    },
    {
        name: "DuckDuckBot",
        pattern: /DuckDuckBot/i,
        category: "search_engine"
    },
    {
        name: "Baiduspider",
        pattern: /Baiduspider/i,
        category: "search_engine"
    },
    {
        name: "Applebot",
        pattern: /Applebot/i,
        category: "search_engine"
    },
    {
        name: "Facebook Crawler",
        pattern: /facebookexternalhit|Facebot/i,
        category: "social_crawler"
    },
    {
        name: "Twitter Crawler",
        pattern: /Twitterbot/i,
        category: "social_crawler"
    },
    {
        name: "AhrefsBot",
        pattern: /AhrefsBot/i,
        category: "seo_crawler"
    },
    {
        name: "SemrushBot",
        pattern: /SemrushBot/i,
        category: "seo_crawler"
    },
    {
        name: "MJ12bot",
        pattern: /MJ12bot/i,
        category: "seo_crawler"
    },
    {
        name: "DotBot",
        pattern: /DotBot/i,
        category: "seo_crawler"
    },
    {
        name: "Screaming Frog",
        pattern: /Screaming Frog/i,
        category: "seo_crawler"
    },
    {
        name: "Generic Crawler",
        pattern: /bot|crawler|spider|scraper/i,
        category: "unknown_crawler"
    }
];

export function detectCrawler(userAgent = "") {
    const ua = String(userAgent);

    for (const crawler of CRAWLER_PATTERNS) {
        if (crawler.pattern.test(ua)) {
            return {
                detected: true,
                name: crawler.name,
                category: crawler.category,
                verification: "unverified"
            };
        }
    }

    return {
        detected: false,
        name: "Browser or unknown client",
        category: "normal_or_unknown",
        verification: "not_applicable"
    };
}
