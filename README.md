# Tech Tool Demo: Azure Application Insights

This repository contains all the assets needed to complete the Tech Tool Demo for Azure Application Insights.

## 1. Demo Application
Located in the `demo-app/` folder. It is a simple Node.js application pre-instrumented with Application Insights.

**To Run the Demo App:**
1. You must have an Azure Subscription.
2. Go to the Azure Portal, search for **Application Insights**, and create a new resource.
3. Once created, copy the **Connection String** from the Overview page.
4. Open `demo-app/index.js` and replace `<YOUR_CONNECTION_STRING_HERE>` with your actual connection string.
5. In your terminal, navigate to `demo-app` and run:
   ```bash
   npm start
   ```
6. Visit the underlying endpoints (e.g., `http://localhost:3000/success`, `http://localhost:3000/error`) manually to generate telemetry data.

## 2. Presentation Slides & Diagram
- **`presentation_draft.md`**: Contains the draft text for your slides, explaining problems solved, patterns, and usage.
- **`architecture_diagram.md`**: Contains an architecture breakdown using mermaid syntax.

## 3. Screen Recording Requirements
To finish your assignment:
1. Start the Node.js application and trigger some endpoints.
2. Open the Azure Portal and navigate to your Application Insights resource.
3. Start your screen recording! Show:
   - Your slides/presentation.
   - The application running locally.
   - The Live Metrics Stream and/or Failures tab in Azure showing the newly generated telemetry data.
4. Upload the video to a shareable platform and submit the link along with your slides.
