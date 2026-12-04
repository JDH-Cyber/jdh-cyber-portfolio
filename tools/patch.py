"""Real-site fixes applied on top of the converted design (run after convert.py).

1. Keyboard shortcuts work page-wide (the canvas only allowed them inside the page root).
2. Live visitor data: IP and network from /api/visitor, browser and OS parsed locally. Nothing is stored.
3. Footer date and build id are placeholders that build.mjs stamps at deploy time.
4. Lighter effects on phones and touch screens.
"""
import sys

app_path, css_path = sys.argv[1], sys.argv[2]
s = open(app_path, encoding="utf-8").read()

def rep(old, new):
    global s
    assert old in s, "patch target missing: " + old[:70]
    s = s.replace(old, new, 1)

# 1. page-wide shortcuts -------------------------------------------------------
rep(" onKeyDown=${v.keys} style=\"position: relative;", " style=\"position: relative;")
rep("componentWillUnmount() {\n", "componentWillUnmount() {\ndocument.removeEventListener('keydown', this._kd);\n")
rep("this._timers = [];\n", """this._timers = [];
this._kd = function (e) { if (self._keysFn) self._keysFn(e); };
document.addEventListener('keydown', this._kd);
fetch('/api/visitor', { cache: 'no-store' })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) { self.setState({ visitor: j || { failed: true } }); })
.catch(function () { self.setState({ visitor: { failed: true } }); });
""")

# 2. visitor data ---------------------------------------------------------------
rep("""renderVals() {
var self = this;
var st = this.state || {};
""", """renderVals() {
var self = this;
var st = this.state || {};
var vis = (function () {
var d = st.visitor, ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
var br = /Edg\\//.test(ua) ? 'Edge' : /OPR\\//.test(ua) ? 'Opera' : /Firefox\\//.test(ua) ? 'Firefox' : /Chrome\\//.test(ua) ? 'Chrome' : /Safari\\//.test(ua) ? 'Safari' : 'Unknown browser';
var os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'unknown OS';
var wait = !d, bad = d && (d.failed || !d.ip);
return {
ip: wait ? 'looking up...' : bad ? 'unavailable' : d.ip,
net: wait ? 'looking up...' : bad ? 'unavailable' : ((d.asn ? 'AS' + d.asn + ' ' : '') + (d.org || '') + (d.country ? ' (' + d.country + ')' : '')).trim() || 'unknown network',
client: br + ' on ' + os
};
})();
""")
rep("{ k: 'src_ip', t: '203.0.113.42 (sample - live value on the real site)' },", "{ k: 'src_ip', t: vis.ip },")
rep("{ k: 'asn', t: '[VISITOR NETWORK / ASN]' },", "{ k: 'network', t: vis.net },")
rep("{ k: 'client', t: '[VISITOR BROWSER AND OS]' } ] },", "{ k: 'client', t: vis.client } ] },")
rep("{ a: '203.0.113.42 (sample)', b: '[VISITOR NETWORK / ASN]', c: '[VISITOR BROWSER AND OS]' } ] }", "{ a: vis.ip, b: vis.net, c: vis.client } ] }")

# 3. build stamp -----------------------------------------------------------------
rep("deployed: '2026-12-03', build: 'a1f9c2',", "deployed: '__DEPLOYED__', build: '__BUILD__',")

open(app_path, "w", encoding="utf-8").write(s)

# 4. stylesheet: page background + lighter phones/touch -------------------------
c = open(css_path, encoding="utf-8").read()
assert "body{margin:0;background:#000}" in c
c = c.replace("body{margin:0;background:#000}", "body{margin:0;background:#F2F4F7}", 1)
c += """
/* real site: lighter on phones and touch screens */
@media (max-width:700px){.rain,.scan-grid,.scan-band,.scan-line,.grain{display:none}}
@media (hover:none){.spot-dots,.spot-glow,.xh{display:none}}
#app>div{overflow-x:clip}
html{scroll-padding-top:110px}
@media (max-width:600px){.tick{display:none}}
noscript p{font:16px/1.5 Inter,system-ui,sans-serif;max-width:640px;margin:15vh auto;padding:0 24px;color:#14171C}
"""
open(css_path, "w", encoding="utf-8").write(c)
print("patched")
