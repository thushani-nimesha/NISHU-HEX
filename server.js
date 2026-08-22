const http = require('http');
const https = require('https');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;

function setCorsHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');
}

function fetchWithRedirects(urlString, maxRedirects = 5) {
    return new Promise((resolve, reject) => {
        if (maxRedirects <= 0) {
            return reject(new Error('Too many redirects'));
        }

        let targetUrl;
        try {
            targetUrl = new URL(urlString);
        } catch (error) {
            return reject(new Error('Invalid URL'));
        }

        const client = targetUrl.protocol === 'https:' ? https : http;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        };

        const req = client.get(targetUrl, options, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                return fetchWithRedirects(res.headers.location, maxRedirects - 1)
                    .then(resolve)
                    .catch(reject);
            }

            if (res.statusCode !== 200) {
                res.resume();
                return reject(new Error(`HTTP ${res.statusCode}`));
            }

            resolve(res);
        });

        req.on('error', reject);
        req.setTimeout(30000, () => {
            req.abort();
            reject(new Error('Request timeout'));
        });
    });
}

const server = http.createServer((req, res) => {
    const requestUrl = new URL(req.url, `http://${req.headers.host}`);
    if (requestUrl.pathname === '/proxy') {
        if (req.method === 'OPTIONS') {
            setCorsHeaders(res);
            res.writeHead(204);
            return res.end();
        }

        const target = requestUrl.searchParams.get('url');
        if (!target) {
            setCorsHeaders(res);
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            return res.end('Missing url parameter');
        }

        fetchWithRedirects(target)
            .then(proxyRes => {
                setCorsHeaders(res);
                const headers = {
                    'Content-Type': proxyRes.headers['content-type'] || 'application/octet-stream',
                };
                if (proxyRes.headers['content-length']) {
                    headers['Content-Length'] = proxyRes.headers['content-length'];
                }
                if (proxyRes.headers['content-disposition']) {
                    headers['Content-Disposition'] = proxyRes.headers['content-disposition'];
                }
                res.writeHead(200, headers);
                proxyRes.pipe(res);
            })
            .catch(error => {
                setCorsHeaders(res);
                res.writeHead(502, { 'Content-Type': 'text/plain' });
                res.end(`Proxy error: ${error.message}`);
            });
        return;
    }

    if (req.method === 'OPTIONS') {
        setCorsHeaders(res);
        res.writeHead(204);
        return res.end();
    }

    setCorsHeaders(res);
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
});

server.listen(PORT, () => {
    console.log(`Download proxy server listening on http://127.0.0.1:${PORT}`);
});

