/* =========================================
   KITCHEN APPLIANCE SERVICE
   CLIENT IP DETECTION
========================================= */

import { isIP } from "node:net";

export function getClientIP(req) {
    const vercelIP = req.headers["x-real-ip"];

    // Check Vercel-provided real IP first
    if (typeof vercelIP === "string") {
        const ip = vercelIP.trim();

        if (isIP(ip)) {
            return ip;
        }
    }

    // Fallback to forwarded IP header
    const forwarded = req.headers["x-forwarded-for"];

    if (typeof forwarded === "string") {
        const candidates = forwarded.split(",");

        for (const candidate of candidates) {
            const ip = candidate.trim();

            if (isIP(ip)) {
                return ip;
            }
        }
    }

    return null;
}
