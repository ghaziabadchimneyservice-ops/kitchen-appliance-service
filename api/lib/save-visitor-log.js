/* =========================================
   KITCHEN APPLIANCE SERVICE
   VISITOR LOG LOGGER
========================================= */

export function saveVisitorLog(record) {
    if (!record || typeof record !== "object") {
        throw new Error("Invalid visitor record");
    }

    const safeRecord = {
        requestId: String(record.requestId || ""),
        timestamp: String(record.timestamp || ""),
        page: String(record.request?.page || ""),
        method: String(record.request?.method || ""),
        ip: String(record.visitor?.ip || "unavailable"),
        device: String(record.visitor?.device || "unknown"),
        browser: String(record.visitor?.browser || "unknown"),
        operatingSystem: String(
            record.visitor?.operatingSystem || "unknown"
        ),
        crawler: String(record.crawler?.name || "unknown"),
        crawlerCategory: String(
            record.crawler?.category || "unknown"
        ),
        verification: String(
            record.crawler?.verification || "unverified"
        ),
        trafficSource: String(
            record.traffic?.source || "unknown"
        )
    };

    // Vercel runtime log.
    // Permanent database storage will be added separately.
    console.log(
        "VISITOR_LOG:",
        JSON.stringify(safeRecord)
    );

    return {
        success: true,
        stored: false,
        storage: "vercel_runtime_log",
        requestId: safeRecord.requestId
    };
}
