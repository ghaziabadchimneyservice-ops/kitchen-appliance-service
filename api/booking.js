/* =========================================
   KITCHEN APPLIANCE SERVICE
   BOOKING API
========================================= */

export default async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {
        const data = req.body || {};

        const name = String(data.name || "").trim();
        const mobile = String(data.mobile || "").replace(/\D/g, "");
        const city = String(data.city || "").trim();
        const appliance = String(data.appliance || "").trim();
        const message = String(data.message || "").trim();

        if (name.length < 2 || name.length > 80) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid name."
            });
        }

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid mobile number."
            });
        }

        const allowedCities = ["Delhi", "Noida", "Ghaziabad"];

        if (!allowedCities.includes(city)) {
            return res.status(400).json({
                success: false,
                message: "Please select a supported city."
            });
        }

        const allowedAppliances = [
            "Kitchen Chimney",
            "Hob",
            "Gas Stove"
        ];

        if (!allowedAppliances.includes(appliance)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid appliance."
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Message is too long."
            });
        }

        // Booking delivery/database connection is pending.
        // Do not claim that a booking has been completed.

        return res.status(202).json({
            success: false,
            pending: true,
            message: "Booking system is not connected yet."
        });

    } catch (error) {
        console.error("Booking API error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}
