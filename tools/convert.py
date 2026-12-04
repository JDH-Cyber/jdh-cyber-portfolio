"""Convert the canvas artboard (Teams.dc.html) into static site files.

Template rules handled:
  {{ path }}                    -> ${v.path} (or a loop variable when in scope)
  attr="{{ path }}"             -> attr=${...}
  attr="a {{p}} b"              -> attr="a ${...} b"
  <sc-for list as>              -> ${(list || []).map((as, $index) => html`...`)}
  <sc-if value>                 -> ${(value) ? html`...` : null}
  hint-* attributes             -> removed
  HTML entities in markup       -> decoded characters (htm does not decode entities)
  void tags                     -> self-closed
  onChange on range inputs      -> onInput (Preact fires change only on release)
"""
import html as H
import re
import sys

src = open(sys.argv[1], encoding="utf-8").read()
out_dir = sys.argv[2]

helmet = src[src.index("<helmet>") + 8 : src.index("</helmet>")]
markup = src[src.index("</helmet>") + 9 : src.index("</x-dc>")].strip()
script_start = src.index('<script type="text/x-dc"')
code = src[src.index(">", script_start) + 1 : src.index("</script>", script_start)]

# ---- helmet -> head links + stylesheet -------------------------------------
links = re.findall(r"<link [^>]+>", helmet)
css = re.search(r"<style>(.*?)</style>", helmet, re.S).group(1).strip()

# ---- markup cleanup -----------------------------------------------------------
markup = re.sub(r'\s+hint-[a-z-]+="[^"]*"', "", markup)
markup = re.sub(r"<(input|br|img|meta)\b([^>]*?)\s*/?>", r"<\1\2 />", markup)
# range input: onChange -> onInput
markup = re.sub(r'(<input type="range"[^>]*?)onChange=', r"\1onInput=", markup)
# decode entities in text and attribute values (none of the markup uses &lt;)
assert "&lt;" not in markup
markup = H.unescape(markup)
assert "`" not in markup and "${" not in markup and "\\" not in markup, "template-unsafe characters in markup"

# ---- holes ---------------------------------------------------------------------
def expr(path, scope):
    path = path.strip()
    if path in ("true", "false", "null"):
        return path
    head = path.split(".")[0]
    if head in scope:
        return scope[head] + path[len(head):]
    return "v." + path

def holes(text, scope):
    # whole-attribute holes: attr="{{x}}" -> attr=${x}
    text = re.sub(r'(\s[A-Za-z-]+)="\{\{([^}]*)\}\}"', lambda m: m.group(1) + "=${" + expr(m.group(2), scope) + "}", text)
    # everything else: {{x}} -> ${x}
    return re.sub(r"\{\{([^}]*)\}\}", lambda m: "${" + expr(m.group(1), scope) + "}", text)

TAG = re.compile(r"<(/?)(sc-for|sc-if)\b([^>]*)>")
counter = [0]

def convert(seg, scope):
    out, pos = [], 0
    while True:
        m = TAG.search(seg, pos)
        if not m:
            out.append(holes(seg[pos:], scope))
            return "".join(out)
        assert m.group(1) == "", "unexpected closing tag at " + str(m.start())
        out.append(holes(seg[pos:m.start()], scope))
        kind, attrs = m.group(2), m.group(3)
        depth, k = 1, m.end()
        while depth:
            n = TAG.search(seg, k)
            assert n, "unclosed " + kind
            if n.group(2) == kind:
                depth += -1 if n.group(1) else 1
            k = n.end()
        body = seg[m.end():n.start()]
        if kind == "sc-for":
            lst = re.search(r'list="\{\{([^}]*)\}\}"', attrs).group(1)
            name = re.search(r'as="([^"]+)"', attrs).group(1)
            counter[0] += 1
            idx = "i" + str(counter[0])
            inner = dict(scope)
            inner[name] = name
            inner["$index"] = idx
            out.append("${(" + expr(lst, scope) + " || []).map((" + name + ", " + idx + ") => html`" + convert(body, inner) + "`)}")
        else:
            cond = re.search(r'value="\{\{([^}]*)\}\}"', attrs).group(1)
            out.append("${(" + expr(cond, scope) + ") ? html`" + convert(body, scope) + "` : null}")
        pos = k

template = convert(markup, {})

# ---- logic class ---------------------------------------------------------------
code = code.replace("class Component extends DCLogic {", "class Site extends DCLogic {", 1)

app = """// Generated from the FINAL v1 design by tools/convert.py - edit the design or this file, not both.
import { h, Component as PreactComponent, render } from './vendor/preact.module.js';
import htm from './vendor/htm.module.js';
const html = htm.bind(h);
class DCLogic extends PreactComponent {}
""" + code.strip() + """

Site.prototype.render = function () {
const v = this.renderVals();
this._keysFn = v.keys;
return html`""" + template + """`;
};

render(html`<${Site} />`, document.getElementById('app'));
"""

open(out_dir + "/assets/app.js", "w", encoding="utf-8").write(app)
open(out_dir + "/assets/styles.css", "w", encoding="utf-8").write(css + "\n")
open("tools/head-links.txt", "w", encoding="utf-8").write("\n".join(links))
print("template chars", len(template), "loops", counter[0])
