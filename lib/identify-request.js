
/* =========================================
   KITCHEN APPLIANCE SERVICE
   CENTRAL REQUEST IDENTIFICATION
   Googlebot + AdsBot + Bingbot
========================================= */

import { classifyBot } from "./classify-bot.js";
import { detectCrawler } from "./detect-crawler.js";
import { getClientIP } from "./get-client-ip.js";
import { verifyGoogleBot } from "./verify-google-bot.js";
import verifyBingBot from "./verify-bing-bot.js";

export async function identifyRequest(req) {

    const userAgent = String(
        req.headers["user-agent"] || ""
    );

    const ip = getClientIP(req);

    // Initial User-Agent classification
    const botClassification = classifyBot(userAgent);

    // Detailed crawler detection
    const crawler = detectCrawler(userAgent);

    let verification = {
        verified: false,
        status: "not_verified",
        reason: "No verification performed"
    };

    // Googlebot verification
    if (ip && botClassification === "googlebot_candidate") {

        const result = await verifyGoogleBot(ip, "googlebot");

        verification = {
            ...result,
            status: result.verified ? "verified" : "unverified"
        };
    }

    // Google AdsBot verification
    else if (ip && botClassification === "google_adsbot_candidate") {

        const result = await verifyGoogleBot(ip, "adsbot");

        verification = {
            ...result,
            status: result.verified ? "verified" : "unverified"
        };
    }

    // Bingbot verification
    else if (
        ip &&
        (
            String(crawler.name || "").toLowerCase().includes("bingbot") ||
            String(botClassification).toLowerCase().includes("bingbot")
        )
    ) {

        const result = await verifyBingBot(ip);

        verification = {
            ...result,
            status: result.verified ? "verified" : "unverified"
        };
    }

    return {
        timestamp: new Date().toISOString(),

        ip: ip || "unavailable",

        userAgent: userAgent.slice(0, 500),

        clientType: crawler.detected
            ? "crawler_candidate"
            : "browser_or_unknown",

        crawler: crawler.name,

        category: crawler.category,

        initialClassification: botClassification,

        verification: verification.status,

        verificationDetails: verification
    };
}
