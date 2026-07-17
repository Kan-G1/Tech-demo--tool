# Tech Tool Demo: Azure Application Insights

A small Node.js/Express service instrumented with Azure Application Insights, used to
demonstrate how request, performance, exception, and custom-event telemetry flows from a
running application into Azure's monitoring blades.

## Demo application

Located in `demo-app/`. It exposes four endpoints, each designed to light up a different
part of Application Insights:

| Endpoint | What it demonstrates |
|---|---|
| `/success` | Request tracking plus a custom event (`SuccessfulRequestEvent`) |
| `/delay` | Performance tracking — responds after a deliberate 2 second delay |
| `/error` | Exception tracking — reports a handled exception and returns HTTP 500 |
| `/generate-load` | Trace volume — emits 100 log traces in one request |

The app runs without Azure configured; it prints a warning and skips telemetry.

## Configuration

The connection string is read from the `APPLICATIONINSIGHTS_CONNECTION_STRING`
environment variable.

> **Do not paste the connection string into `index.js`.** This repository is public, and
> the connection string contains your InstrumentationKey. Anyone who finds it can send
> telemetry to your resource.

1. In the [Azure Portal](https://portal.azure.com), create an **Application Insights** resource.
2. Copy the **Connection String** from its Overview page.
3. Set it in your shell, then start the app:

   ```bash
   # Windows PowerShell
   $env:APPLICATIONINSIGHTS_CONNECTION_STRING = "InstrumentationKey=...;IngestionEndpoint=..."

   # macOS / Linux
   export APPLICATIONINSIGHTS_CONNECTION_STRING="InstrumentationKey=...;IngestionEndpoint=..."
   ```

   ```bash
   cd demo-app
   npm install
   npm start
   ```

The app logs `Application Insights initialized.` when the connection string is picked up,
instead of the warning banner.

## Recording the demo

See [RECORDING_GUIDE.md](RECORDING_GUIDE.md) for a shot-by-shot walkthrough of capturing
this as a GIF.

## Supporting material

- **`presentation_draft.md`** — slide text covering the problems solved, patterns, and usage.
- **`architecture_diagram.md`** — architecture breakdown in mermaid syntax.
