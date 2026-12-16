/* =========================================
   KITCHEN APPLIANCE SERVICE
   SERVER-SIDE VISITOR TRACKING API
========================================= */

export default async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    // Allow only POST requests
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {
        const data = req.body || {};

        // Basic request validation
        if (
            typeof data.page !== "string" ||
            typeof data.device !== "string" ||
            typeof data.browser !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid tracking data"
            });
        }

        // Limit and clean incoming values
        const visitor = {
            page: data.page.slice(0, 200),
            device: data.device.slice(0, 30),
            browser: data.browser.slice(0, 30),
            traffic: String(data.traffic || "unknown").slice(0, 40),
            botCandidate: String(data.botCandidate || "unknown").slice(0, 50),
            language: String(data.language || "unknown").slice(0, 30),
            screen: {
                width: Number(data.screen?.width) || 0,
                height: Number(data.screen?.height) || 0
            },
            timestamp: new Date().toISOString()
        };

        // Server-side request metadata
        const userAgent = String(req.headers["user-agent"] || "unknown");
        const forwardedFor = String(
            req.headers["x-forwarded-for"] || ""
        );

        // Do not treat User-Agent as verified bot identity.
        const serverRecord = {
            ...visitor,
            userAgent: userAgent.slice(0, 300),
            ipAvailable: Boolean(forwardedFor),
            botVerification: "not_verified"
        };

        // Vercel runtime log (not permanent database storage)
        console.log("VISITOR_TRACKING:", JSON.stringify(serverRecord));

        return res.status(200).json({
            success: true,
            message: "Tracking received"
        });

    } catch (error) {
        console.error("Tracking API error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
