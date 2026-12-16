
/* =========================================
   KITCHEN APPLIANCE SERVICE
   BING BOT VERIFICATION
   Reverse DNS + Forward DNS
========================================= */

const dns = require("node:dns").promises;
const net = require("node:net");

function normalizeIP(ip) {
    if (typeof ip !== "string") return "";

    return ip
        .trim()
        .replace(/^::ffff:/i, "");
}

async function verifyBingBot(ip) {

    const clientIP = normalizeIP(ip);

    if (!clientIP || net.isIP(clientIP) === 0) {
        return {
            verified: false,
            reason: "Invalid IP"
        };
    }

    try {
        // Reverse DNS lookup
        const hostnames = await dns.reverse(clientIP);

        for (const hostname of hostnames) {

            const host = hostname
                .toLowerCase()
                .replace(/\.$/, "");

            // Bing crawler hostname check
            if (!host.endsWith(".search.msn.com")) {
                continue;
            }

            // Forward DNS lookup
            const addresses = await dns.lookup(host, {
                all: true,
                verbatim: true
            });

            const matched = addresses.some(
                item =>
                    normalizeIP(item.address) === clientIP
            );

            if (matched) {
                return {
                    verified: true,
                    crawler: "Bingbot",
                    ip: clientIP,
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

module.exports = verifyBingBot;
