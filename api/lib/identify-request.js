
/* =========================================
   KITCHEN APPLIANCE SERVICE
   CENTRAL REQUEST IDENTIFICATION
========================================= */

import { classifyBot } from "./classify-bot.js";
import { detectCrawler } from "./detect-crawler.js";
import { getClientIP } from "./get-client-ip.js";
import { verifyGoogleBot } from "./verify-google-bot.js";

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

    // Verify Google crawler candidates
    if (ip && botClassification === "googlebot_candidate") {
        const result = await verifyGoogleBot(ip, "googlebot");

        verification = {
            ...result,
            status: result.verified ? "verified" : "unverified"
        };
    }

    if (ip && botClassification === "google_adsbot_candidate") {
        const result = await verifyGoogleBot(ip, "adsbot");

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
