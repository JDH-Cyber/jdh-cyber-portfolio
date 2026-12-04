"""Local test server: serves dist/ with the same headers as public/_headers and a mock /api/visitor."""
import http.server, json, os, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "dist"
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 8787

headers = []
block = None
for line in open(os.path.join(ROOT, "_headers"), encoding="utf-8"):
    if not line.strip():
        continue
    if not line.startswith(" "):
        block = line.strip()
        continue
    if block == "/*":
        k, v = line.strip().split(":", 1)
        headers.append((k.strip(), v.strip()))

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)
    def end_headers(self):
        for k, v in headers:
            if k == "Strict-Transport-Security":
                continue
            self.send_header(k, v.replace(" upgrade-insecure-requests", ""))
        super().end_headers()
    def do_GET(self):
        if self.path.startswith("/api/visitor"):
            body = json.dumps({"ip": "198.51.100.7", "asn": 64500, "org": "Example Net", "country": "US"}).encode()
            self.send_response(200)
            self.send_header("content-type", "application/json")
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()
    def log_message(self, *a):
        pass

http.server.ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
