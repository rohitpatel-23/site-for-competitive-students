// Vercel Serverless Function: /api/resolve-link
// On-Demand Exact Official Notification / Apply / Admit Card / Result Deep-Link Extractor
// Strictly returns ONLY official Government / Board / PSU URLs (never competitor or social links)

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    try {
        const rawUrl = req.query?.url || new URL(req.url, 'https://localhost').searchParams.get('url');
        if (!rawUrl) {
            return res.status(400).json({ success: false, error: 'Missing url parameter' });
        }

        let parsed;
        try {
            parsed = new URL(rawUrl);
        } catch (e) {
            return res.status(400).json({ success: false, error: 'Invalid URL' });
        }

        // Strict origin allowlist to prevent SSRF
        if (
            parsed.protocol !== 'https:' ||
            (parsed.hostname !== 'www.sarkariresult.com' && parsed.hostname !== 'sarkariresult.com')
        ) {
            return res.status(403).json({ success: false, error: 'Disallowed upstream host' });
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4500);

        const response = await fetch(parsed.toString(), {
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': 'https://www.google.com/'
            },
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            return res.status(200).json({ success: false, error: `Upstream status ${response.status}` });
        }

        const html = await response.text();
        const extracted = extractOfficialDeepLinks(html);

        return res.status(200).json({
            success: Boolean(extracted.applyUrl || extracted.pdfUrl || extracted.webUrl),
            ...extracted
        });
    } catch (err) {
        return res.status(200).json({ success: false, error: err.message });
    }
}

function isOfficialExternalUrl(urlStr) {
    try {
        const u = new URL(urlStr);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
        const host = u.hostname.toLowerCase();

        // Strictly block competitors, social networks, URL shorteners, ad platforms
        const blocked = [
            'sarkariresult', 'rojgarresult', 'sarkarinaukri', 'freejobalert', 'sarkariexam',
            't.me', 'telegram', 'whatsapp', 'facebook', 'instagram', 'twitter', 'x.com',
            'youtube', 'youtu.be', 'play.google.com', 'apps.apple.com', 'tinyurl', 'bit.ly',
            'goo.gl', 'amzn', 'flipkart', 'google.com', 'linkedin', 'pinterest'
        ];
        if (blocked.some(b => host.includes(b))) return false;

        // Allow authoritative Indian government, academic, banking, PSU, and exam hosting domains
        const officialSuffixes = ['.gov.in', '.nic.in', '.ac.in', '.res.in', '.org.in', '.edu.in'];
        const trustedHosts = [
            'ibps.in', 'sbi.co.in', 'rbi.org.in', 'digialm.com', 'onlinesbi.sbi',
            'iffco.in', 'concorindia.co.in', 'iocl.com', 'ongcindia.com', 'bhel.in',
            'coalindia.in', 'eximbankindia.in', 'allahabadhighcourt.in', 'consortiumofnlus.ac.in',
            'nta.ac.in', 'ctet.nic.in', 'upsssc.gov.in', 'ssc.gov.in', 'rrbapply.gov.in',
            'uppbpb.gov.in', 'upsc.gov.in', 'upsconline.nic.in'
        ];

        return officialSuffixes.some(s => host.endsWith(s)) || trustedHosts.some(h => host === h || host.endsWith('.' + h));
    } catch (e) {
        return false;
    }
}

function extractOfficialDeepLinks(html) {
    let applyUrl = null;
    let pdfUrl = null;
    let webUrl = null;

    // Look for table rows <tr>...</tr> containing link label + anchor
    const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let trMatch;

    while ((trMatch = trRegex.exec(html)) !== null) {
        const rowHtml = trMatch[1];
        const rowText = rowHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();

        const anchorRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
        let aMatch;
        while ((aMatch = anchorRegex.exec(rowHtml)) !== null) {
            const href = aMatch[1].trim();
            const linkText = aMatch[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
            if (!isOfficialExternalUrl(href)) continue;

            const combined = `${rowText} ${linkText}`;

            if (!applyUrl && /(?:apply online|registration|login|download admit card|admit card|hall ticket|exam city|download result|check result|merit list|score\s*card|answer key|check status|objection)/i.test(combined)) {
                applyUrl = href;
            } else if (!pdfUrl && (href.toLowerCase().includes('.pdf') || /(?:notification|notice|corrigendum|syllabus|cutoff|brochure|advertisement)/i.test(combined))) {
                pdfUrl = href;
            } else if (!webUrl && /(?:official website|home\s*page|board website)/i.test(combined)) {
                webUrl = href;
            }
        }
    }

    // Fallback: scan remaining official anchors if any slot is empty
    if (!applyUrl || !pdfUrl || !webUrl) {
        const allAnchors = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
        let m;
        while ((m = allAnchors.exec(html)) !== null) {
            const href = m[1].trim();
            if (!isOfficialExternalUrl(href)) continue;
            if (!pdfUrl && href.toLowerCase().includes('.pdf')) {
                pdfUrl = href;
            } else if (!webUrl) {
                webUrl = href;
            }
        }
    }

    return { applyUrl, pdfUrl, webUrl };
}
