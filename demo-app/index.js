const appInsights = require('applicationinsights');
const express = require('express');

// Initialize Application Insights explicitly with connection string
// (Make sure to replace the placeholder connection string below with your own from Azure Portal)
const connectionString = process.env.APPLICATIONINSIGHTS_CONNECTION_STRING || "<YOUR_CONNECTION_STRING_HERE>";

if (connectionString !== "<YOUR_CONNECTION_STRING_HERE>") {
    appInsights.setup(connectionString)
      .setAutoDependencyCorrelation(true)
      .setAutoCollectRequests(true)
      .setAutoCollectPerformance(true, true)
      .setAutoCollectExceptions(true)
      .setAutoCollectDependencies(true)
      .setAutoCollectConsole(true)
      .setUseDiskRetryCaching(true)
      .setSendLiveMetrics(true)
      .setDistributedTracingMode(appInsights.DistributedTracingModes.AI_AND_W3C);
      
    appInsights.start();
    console.log("Application Insights initialized.");
} else {
    console.warn("======================================================================");
    console.warn("WARNING: APPLICATIONINSIGHTS_CONNECTION_STRING is not set.");
    console.warn("Please replace <YOUR_CONNECTION_STRING_HERE> with your Azure Connection String.");
    console.warn("Telemetry will not be sent to Azure until this is done.");
    console.warn("======================================================================");
}

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Welcome to the Azure Application Insights Demo App!');
});

// Endpoint to simulate successful traffic
app.get('/success', (req, res) => {
    // Manually track a custom event
    if (appInsights.defaultClient) {
        appInsights.defaultClient.trackEvent({ name: "SuccessfulRequestEvent" });
    }
    res.send('This is a successful response.');
});

// Endpoint to simulate a delay (to show performance tracking)
app.get('/delay', (req, res) => {
    setTimeout(() => {
        res.send('This response was delayed by 2 seconds.');
    }, 2000);
});

// Endpoint to simulate an error (to show exception tracking)
app.get('/error', (req, res) => {
    try {
        throw new Error("Simulated backend exception for Application Insights");
    } catch (err) {
        if (appInsights.defaultClient) {
             appInsights.defaultClient.trackException({ exception: err });
        }
        res.status(500).send('An error occurred!');
    }
});

// Endpoint to generate artificial load
app.get('/generate-load', (req, res) => {
    for (let i = 0; i < 100; i++) {
        if (appInsights.defaultClient) {
             appInsights.defaultClient.trackTrace({ message: `Simulated log trace #${i}` });
        }
    }
    res.send('Generated 100 log traces.');
});

app.listen(port, () => {
    console.log(`Demo app listening at http://localhost:${port}`);
    console.log(`Please go to the following endpoints to generate telemetry:`);
    console.log(`  - http://localhost:${port}/success`);
    console.log(`  - http://localhost:${port}/delay`);
    console.log(`  - http://localhost:${port}/error`);
    console.log(`  - http://localhost:${port}/generate-load`);
});
