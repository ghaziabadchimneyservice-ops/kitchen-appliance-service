
/* =========================================
   KITCHEN APPLIANCE SERVICE
   GOOGLE CRAWLER DNS VERIFICATION
   Reverse DNS + Forward DNS
========================================= */

import dns from "node:dns/promises";
import { isIP } from "node:net";

function isAllowedHostname(hostname, botType) {
    const host = hostname.toLowerCase().replace(/\.$/, "");

    if (botType === "googlebot") {
        return (
            host.endsWith(".googlebot.com") ||
            host.endsWith(".geo.googlebot.com")
        );
    }

    if (botType === "adsbot") {
        return (
            host.endsWith(".google.com") &&
            host.startsWith("rate-limited-proxy-")
        );
    }

    return false;
}

async function hostnameResolvesToIP(hostname, originalIP) {
    try {
        const addresses = await dns.lookup(hostname, {
            all: true,
            verbatim: true
        });

        return addresses.some(
            record => record.address === originalIP
        );
    } catch {
        return false;
    }
}

export async function verifyGoogleBot(ip, botType) {
    if (!ip || !isIP(ip)) {
        return {
            verified: false,
            reason: "Invalid IP address"
        };
    }

    if (!["googlebot", "adsbot"].includes(botType)) {
        return {
            verified: false,
            reason: "Unsupported bot type"
        };
    }

    try {
        // Step 1: Reverse DNS lookup
        const hostnames = await dns.reverse(ip);

        if (!hostnames || hostnames.length === 0) {
            return {
                verified: false,
                reason: "No reverse DNS record"
            };
        }

        // Step 2: Check hostname and forward DNS
        for (const hostname of hostnames) {
            if (!isAllowedHostname(hostname, botType)) {
                continue;
            }

            const confirmed = await hostnameResolvesToIP(
                hostname,
                ip
            );

            if (confirmed) {
                return {
                    verified: true,
                    botType,
                    hostname,
                    method: "reverse_and_forward_dns"
                };
            }
        }

        return {
            verified: false,
            reason: "DNS verification failed"
        };

    } catch (error) {
        return {
            verified: false,
            reason: "DNS lookup unavailable"
        };
    }
}
