# Recording the demo as a GIF

The goal is a short loop (20–40 seconds) that shows telemetry leaving the app and
arriving in Azure. Keep it silent and tight — a GIF has no audio and nobody scrubs.

## Before you record

1. **Create the Application Insights resource** in the [Azure Portal](https://portal.azure.com).
   Application Insights includes a monthly free data allowance, and this demo sends a
   trivial amount of telemetry, so it should cost nothing. Check current pricing before
   leaving anything running.

2. **Start the app with the connection string set** (see the README). Confirm the console
   prints `Application Insights initialized.` — if you see the warning banner instead, the
   variable is not set and nothing will reach Azure.

3. **Open Live Metrics** in the portal: your resource → *Investigate* → **Live Metrics**.
   Telemetry appears here within seconds, whereas the Failures and Performance blades can
   lag several minutes. For a short GIF, Live Metrics is the one that actually shows
   something happening.

4. **Warm it up.** Hit `/success` once before recording so the pipeline is connected and
   the first frame isn't an empty chart.

5. **Arrange your windows** side by side: terminal or browser on the left, Azure Live
   Metrics on the right. The payoff of the GIF is seeing both at once.

## Shot list

| # | Duration | What to show |
|---|---|---|
| 1 | ~3s | Live Metrics idle — a flat baseline, so the spike has contrast |
| 2 | ~5s | Hit `/generate-load`, then watch the request rate spike |
| 3 | ~5s | Hit `/error`, then point at the failure appearing in the stream |
| 4 | ~5s | Hit `/delay`, showing the 2s response time in the duration chart |
| 5 | ~4s | Rest on the populated Live Metrics view |

Trigger the endpoints from a browser tab or a terminal:

```bash
curl http://localhost:3000/generate-load
curl http://localhost:3000/error
curl http://localhost:3000/delay
```

## Capturing it

**[ScreenToGif](https://www.screentogif.com/)** (free, Windows) is the easiest option:
record a screen region, trim the dead frames, export as GIF.

Settings that keep the file small enough for GitHub to render inline:

- Record at **15 fps** — plenty for charts, half the size of 30 fps
- Capture a **region**, not the full screen
- Keep it **under ~10 MB**; GitHub will not render very large GIFs well
- Trim any pause where nothing moves

## Adding it to the repo

Save as `demo.gif` in the repo root, then reference it near the top of the README:

```markdown
![Application Insights demo](demo.gif)
```

## Before you publish

- **Blur or crop your subscription ID and resource group** if they appear in the portal
  breadcrumb. They are not secrets, but there is no reason to publish them.
- **Never let the connection string appear on screen** — not in the terminal, not in an
  env listing, not in the portal's Overview panel. Treat it like a password.
- Delete or stop the Azure resource when you are done if you are not using it.
