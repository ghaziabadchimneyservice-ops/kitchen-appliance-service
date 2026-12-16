/* =========================================
   KITCHEN APPLIANCE SERVICE
   REQUEST INFORMATION COLLECTOR
========================================= */

import { getDeviceInfo } from "./get-device-info.js";
import { getTrafficSource } from "./get-traffic-source.js";
import { identifyRequest } from "./identify-request.js";

export async function getRequestInfo(req) {

    const userAgent = String(
        req.headers["user-agent"] || "unknown"
    );

    const requestUrl = new URL(
        req.url || "/",
        "https://example.com"
    );

    const identification = await identifyRequest(req);

    const deviceInfo = getDeviceInfo(userAgent);

    const trafficInfo = getTrafficSource(req);

    return {
        requestId: crypto.randomUUID(),

        timestamp: new Date().toISOString(),

        request: {
            method: req.method,
            page: requestUrl.pathname,
            query: requestUrl.search.slice(0, 500)
        },

        visitor: {
            ip: identification.ip,
            userAgent: identification.userAgent,
            device: deviceInfo.device,
            operatingSystem: deviceInfo.operatingSystem,
            browser: deviceInfo.browser
        },

        crawler: {
            detected: identification.clientType === "crawler_candidate",
            name: identification.crawler,
            category: identification.category,
            classification: identification.initialClassification,
            verification: identification.verification
        },

        traffic: trafficInfo
    };
}
