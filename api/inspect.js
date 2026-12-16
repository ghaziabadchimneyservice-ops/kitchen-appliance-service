
/* =========================================
   KITCHEN APPLIANCE SERVICE
   SERVER REQUEST INSPECTION API
========================================= */

import { getRequestInfo } from "../lib/get-request-info.js";
import { getCountryInfo } from "../lib/get-country-info.js";
import { saveVisitorLog } from "../lib/save-visitor-log.js";

export default async function handler(req, res) {

    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST" && req.method !== "GET") {
        res.setHeader("Allow", "GET, POST");

        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {
        const requestInfo = await getRequestInfo(req);

        const countryInfo = getCountryInfo(req);

        const visitorRecord = {
            ...requestInfo,
            location: countryInfo
        };

        const logResult = saveVisitorLog(visitorRecord);

        return res.status(200).json({
            success: true,
            message: "Request inspected",
            requestId: logResult.requestId,
            crawler: visitorRecord.crawler,
            location: visitorRecord.location
        });

    } catch (error) {

        console.error("Request inspection error:", error);

        return res.status(500).json({
            success: false,
            message: "Inspection failed"
        });
    }
}
