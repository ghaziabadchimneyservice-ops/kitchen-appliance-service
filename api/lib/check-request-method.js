/* =========================================
   KITCHEN APPLIANCE SERVICE
   REQUEST METHOD VALIDATOR
========================================= */

const ALLOWED_METHODS = ["GET", "POST", "HEAD"];

export function checkRequestMethod(req) {
    const method = String(req.method || "").toUpperCase();

    return {
        allowed: ALLOWED_METHODS.includes(method),
        method,
        reason: ALLOWED_METHODS.includes(method)
            ? "Allowed request method"
            : "Unsupported request method"
    };
}
