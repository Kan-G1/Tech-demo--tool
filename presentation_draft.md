# Tech Tool Demo: Azure Application Insights

## Slide 1: Title Slide
**Title:** Azure Application Insights
**Subtitle:** Intelligent APM (Application Performance Management) for Modern Web Apps
**Presenters:** [Your Group Name/Your Name]

## Slide 2: What is Application Insights?
* A feature of **Azure Monitor**.
* An extensible Application Performance Management (APM) service for developers.
* Works for multiple platforms including .NET, Node.js, Java, and Python.
* Automatically collects telemetry data to help you understand how your app is performing and being used.

## Slide 3: What Problems Does it Solve?
* **Performance Bottlenecks:** Identifies slow requests, slow database queries, and external API delays.
* **Failure Diagnostics:** Tracks unhandled exceptions and failed requests, giving exact stack traces and context.
* **User Tracking & Usage:** Monitors page views, user sessions, and custom events to see how users interact with the app.
* **System Health:** Provides live metrics (Live Metrics Stream) to observe the system under load in real-time.

## Slide 4: Usage Architecture
*(Insert Architecture Diagram here)*
**Diagram Description:**
1. **Your Application:** Has the Application Insights SDK installed (or is auto-instrumented).
2. **Telemetry Pipeline:** SDK batches telemetry (Requests, Exceptions, Traces, Custom Events).
3. **Azure Monitor / App Insights:** Ingests the data using your unique Connection String.
4. **Insights UI:** Data is queried using KQL (Kusto Query Language), visualized on dashboards, and used to trigger alerts.

## Slide 5: Key Operations and Patterns
* **Auto-Instrumentation Pattern:** For many Azure hosts (like Azure App Service), no code changes are required—it attaches automatically at runtime.
* **Distributed Tracing:** Implements W3C Trace Context, injecting a trace ID into headers. This allows correlating requests across multiple microservices to follow the path of a single transaction.
* **Live Metrics Stream:** A pattern for real-time observability (metrics show up within 1 second) useful during deployments or live troubleshooting.

## Slide 6: Demo Overview
* **Demo App:** A simple Node.js application.
* **Showcase:** 
  1. Triggering standard HTTP requests.
  2. Simulating backend delays.
  3. Generating unhandled exceptions.
* **Azure Portal:** Showing the Live Metrics, Application Map, and Failures dashboard.
