/* =========================================
   KITCHEN APPLIANCE SERVICE
   VISITOR LANGUAGE IDENTIFICATION
========================================= */

export function getLanguageInfo(req) {
    const header = String(
        req.headers["accept-language"] || ""
    );

    const languages = header
        .split(",")
        .map(item => item.split(";")[0].trim())
        .filter(Boolean)
        .slice(0, 10);

    return {
        primaryLanguage: languages[0] || "unknown",
        languages,
        source: "accept-language-header"
    };
}
