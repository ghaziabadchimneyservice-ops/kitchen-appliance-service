/* =========================================
   KITCHEN APPLIANCE SERVICE
   SCREEN & DEVICE INFORMATION
========================================= */

export function getScreenInfo(req) {
    const width = Number(req.headers["x-screen-width"]) || null;
    const height = Number(req.headers["x-screen-height"]) || null;

    const deviceType =
        req.headers["x-device-type"] || "unknown";

    return {
        screenWidth: width,
        screenHeight: height,
        deviceType: String(deviceType).slice(0, 30),
        screenDataAvailable: Boolean(width && height)
    };
}
