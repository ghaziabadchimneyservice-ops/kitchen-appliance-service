/* =========================================
   KITCHEN APPLIANCE SERVICE
   SERVER HEALTH CHECK API
========================================= */

export default async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");

        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    return res.status(200).json({
        success: true,
        website: "Kitchen Appliance Service",
        server: "online",
        api: "working",
        timestamp: new Date().toISOString()
    });
}
