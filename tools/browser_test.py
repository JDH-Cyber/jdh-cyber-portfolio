"""Headless check: load the site under the real CSP, click through blue -> red -> terminal -> blue -> incident."""
import asyncio, sys
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:8787"
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/shots"

async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 900})
        pg.on("console", lambda m: errs.append(("console." + m.type, m.text)) if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: errs.append(("pageerror", str(e))))
        await pg.goto(BASE + "/", wait_until="load")
        await pg.wait_for_timeout(1500)
        print("title:", await pg.title())
        print("h1:", (await pg.inner_text("h1")).replace("\n", " "))
        await pg.screenshot(path=OUT + "/1-blue-cover.png")
        # visitor row in the console "you" query
        await pg.click("button.chip:has-text('you')")
        await pg.wait_for_timeout(500)
        print("you row:", (await pg.inner_text("#console .row")).replace("\n", " | "))
        # slider + footer stamp
        print("footer:", (await pg.inner_text("footer")).replace("\n", " "))
        # global keyboard shortcut: T opens the team switch without clicking first
        await pg.goto(BASE + "/", wait_until="load")
        await pg.wait_for_timeout(800)
        await pg.keyboard.press("t")
        await pg.wait_for_selector(".engage", timeout=8000)
        await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(1800)
        print("team after switch:", await pg.inner_text(".team"))
        await pg.screenshot(path=OUT + "/2-red-cover.png")
        # terminal
        await pg.fill("#cmdin", "cat /etc/shadow")
        await pg.press("#cmdin", "Enter")
        await pg.wait_for_timeout(300)
        await pg.fill("#cmdin", "whoami")
        await pg.press("#cmdin", "Enter")
        await pg.wait_for_timeout(300)
        await pg.locator("#sandbox").scroll_into_view_if_needed()
        await pg.wait_for_timeout(900)
        await pg.screenshot(path=OUT + "/3-red-terminal.png")
        print("events sent:", await pg.inner_text(".sbx-bar div:last-child"))
        # red resume should fail on purpose
        await pg.click("#contact a:has-text('Resume')")
        await pg.wait_for_timeout(1300)
        print("red resume toast:", (await pg.inner_text(".toast")).replace("\n", " / "))
        # back to blue, incident flow
        await pg.click("button.team")
        await pg.wait_for_selector(".engage", timeout=8000)
        await pg.click(".engage")
        await pg.wait_for_timeout(1800)
        print("incident visible:", await pg.is_visible("#incident"))
        await pg.click("#incident button:has-text('Build detections')")
        await pg.wait_for_timeout(2600)
        print("detections:", await pg.locator(".det").count())
        await pg.locator("#incident").scroll_into_view_if_needed()
        await pg.screenshot(path=OUT + "/4-blue-incident.png")
        # mobile
        m = await b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        m.on("pageerror", lambda e: errs.append(("mobile pageerror", str(e))))
        await m.goto(BASE + "/", wait_until="load")
        await m.wait_for_timeout(1200)
        sw = await m.evaluate("document.documentElement.scrollWidth")
        print("mobile scrollWidth:", sw)
        await m.screenshot(path=OUT + "/5-mobile.png")
        # subpages
        for path in ["/control-mapping.html", "/samples/oob-advisory-sample.html", "/nope"]:
            sp = await b.new_page()
            sp.on("console", lambda msg, path=path: errs.append((path, msg.text)) if msg.type == "error" else None)
            r = await sp.goto(BASE + path, wait_until="load")
            await sp.wait_for_timeout(500)
            print(path, r.status, "|", (await sp.title()))
            if path == "/control-mapping.html":
                w = await sp.evaluate("getComputedStyle(document.querySelector('.trk i')).width")
                print("  coverage bar width:", w, "| matrix rows:", await sp.locator("#mx tr").count())
                await sp.screenshot(path=OUT + "/6-mapping.png")
        await b.close()
    print("--- errors/warnings ---")
    for e in errs:
        print(e)

asyncio.run(main())
