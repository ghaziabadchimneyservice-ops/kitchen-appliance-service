/* =========================================
   KITCHEN APPLIANCE SERVICE
   VISITOR TRACKING
   User-Agent is not proof of bot identity.
   No cloaking: same page for everyone.
========================================= */

(function () {
    "use strict";

    const TRACK_API = "/api/track";

    function getDeviceType() {
        const ua = navigator.userAgent || "";

        if (/tablet|ipad/i.test(ua)) {
            return "tablet";
        }

        if (/mobile|android|iphone|ipod/i.test(ua)) {
            return "mobile";
        }

        return "desktop";
    }

    function getBrowser() {
        const ua = navigator.userAgent || "";

        if (/Edg\//i.test(ua)) return "Edge";
        if (/Chrome\//i.test(ua)) return "Chrome";
        if (/Firefox\//i.test(ua)) return "Firefox";
        if (/Safari\//i.test(ua)) return "Safari";

        return "Other";
    }

    function getTrafficType() {
        const params = new URLSearchParams(window.location.search);

        if (
            params.has("gclid") ||
            params.has("gbraid") ||
            params.has("wbraid")
        ) {
            return "google_ads_click";
        }

        return "direct_or_other";
    }

    function getBotCandidate() {
        const ua = navigator.userAgent || "";

        if (/AdsBot-Google/i.test(ua)) {
            return "google_adsbot_candidate";
        }

        if (/Googlebot/i.test(ua)) {
            return "googlebot_candidate";
        }

        if (/bingbot/i.test(ua)) {
            return "bingbot_candidate";
        }

        if (/bot|crawler|spider/i.test(ua)) {
            return "other_bot_candidate";
        }

        return "browser_visitor";
    }

    function sendVisitorData() {
        const visitorData = {
            page: window.location.pathname,
            device: getDeviceType(),
            browser: getBrowser(),
            traffic: getTrafficType(),
            botCandidate: getBotCandidate(),
            screen: {
                width: window.screen.width,
                height: window.screen.height
            },
            language: navigator.language || "unknown",
            timestamp: new Date().toISOString()
        };

        fetch(TRACK_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(visitorData),
            keepalive: true
        }).catch(function () {
            // Tracking failure should not affect the website.
        });
    }

    sendVisitorData();

})();
