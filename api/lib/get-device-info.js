/* =========================================
   KITCHEN APPLIANCE SERVICE
   DEVICE & BROWSER IDENTIFICATION
========================================= */

export function getDeviceInfo(userAgent = "") {
    const ua = String(userAgent);

    let device = "desktop";
    let operatingSystem = "unknown";
    let browser = "unknown";

    // Device detection
    if (/iPad|Tablet/i.test(ua)) {
        device = "tablet";
    } else if (/Mobile|Android|iPhone|iPod/i.test(ua)) {
        device = "mobile";
    }

    // Operating system
    if (/Windows/i.test(ua)) {
        operatingSystem = "Windows";
    } else if (/Android/i.test(ua)) {
        operatingSystem = "Android";
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
        operatingSystem = "iOS";
    } else if (/Mac OS X/i.test(ua)) {
        operatingSystem = "macOS";
    } else if (/Linux/i.test(ua)) {
        operatingSystem = "Linux";
    }

    // Browser
    if (/Edg\//i.test(ua)) {
        browser = "Edge";
    } else if (/SamsungBrowser/i.test(ua)) {
        browser = "Samsung Internet";
    } else if (/OPR\/|Opera/i.test(ua)) {
        browser = "Opera";
    } else if (/Firefox\//i.test(ua)) {
        browser = "Firefox";
    } else if (/Chrome\//i.test(ua)) {
        browser = "Chrome";
    } else if (/Safari\//i.test(ua)) {
        browser = "Safari";
    }

    return {
        device,
        operatingSystem,
        browser
    };
}
