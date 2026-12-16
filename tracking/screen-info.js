/* =========================================
   KITCHEN APPLIANCE SERVICE
   BROWSER SCREEN INFORMATION
========================================= */

(function () {
    "use strict";

    function sendScreenInfo() {
        const screenData = {
            width: window.screen.width,
            height: window.screen.height,
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
            deviceType:
                window.innerWidth <= 767
                    ? "mobile"
                    : window.innerWidth <= 1024
                        ? "tablet"
                        : "desktop"
        };

        fetch("/api/inspect", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-screen-width": String(screenData.width),
                "x-screen-height": String(screenData.height),
                "x-device-type": screenData.deviceType
            },
            body: JSON.stringify(screenData),
            keepalive: true
        }).catch(function () {
            // Tracking failure must not affect the website.
        });
    }

    sendScreenInfo();

})();
