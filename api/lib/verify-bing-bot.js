/* =========================================
   KITCHEN APPLIANCE SERVICE
   BING BOT VERIFICATION
   Reverse DNS + Forward DNS
========================================= */

import dns from "node:dns/promises";
import { isIP } from "node:net";

export async function verifyBingBot(ip) {

    if (!ip || !isIP(ip)) {
        return {
            verified: false,
            reason: "Invalid IP"
        };
    }

    try {
        // Reverse DNS lookup
        const hostnames = await dns.reverse(ip);

        for (const hostname of hostnames) {

            const host = hostname
                .toLowerCase()
                .replace(/\.$/, "");

            // Bing official crawler hostname suffix
            if (!host.endsWith(".search.msn.com")) {
                continue;
            }

            // Forward DNS lookup
            const addresses = await dns.lookup(host, {
                all: true,
                verbatim: true
            });

            const matched = addresses.some(
                item => item.address === ip
            );

            if (matched) {
                return {
                    verified: true,
                    crawler: "Bingbot",
                    hostname: host,
                    method: "reverse_and_forward_dns"
                };
            }
        }

        return {
            verified: false,
            reason: "Bing DNS verification failed"
        };

    } catch (error) {
        return {
            verified: false,
            reason: "DNS lookup unavailable"
        };
    }
}
