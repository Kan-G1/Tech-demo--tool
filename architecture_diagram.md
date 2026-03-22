# Application Insights Architecture Diagram

This diagram explains how Application Insights fits into the application stack. You can include this as a visual in your slide presentation.

```mermaid
graph LR
    subgraph Client [Client Application / Browser]
        A[User Requests]
    end

    subgraph AppService [Node.js Express App]
        B[Demo Application]
        C[Application Insights SDK]
        B --> |Logs, Metrics, Exceptions| C
    end

    subgraph Azure [Azure Cloud]
        D[(Azure Monitor / App Insights)]
        E[Live Metrics Stream]
        F[Log Analytics / Query]
        
        C --> |Telemetry Batching via Connection Key| D
        D --> E
        D --> F
    end

    A --> |HTTP GET /success| B
    A --> |HTTP GET /error| B
```
