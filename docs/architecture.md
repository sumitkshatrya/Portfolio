# Portfolio architecture

```mermaid
flowchart LR
  B[Visitor browser] --> C[React portfolio]
  C --> D[Project and profile data]
  C --> A[Express chat and health API]
  A --> K[Grounded portfolio knowledge]
  A --> AI[AI service]
```

The client renders the portfolio sections from its local data modules. The server uses grounded portfolio knowledge and an AI service for chat; the tests cover metadata consistency, grounded responses, CORS and validation. No production AI credentials are required for the existing fallback/API tests.

Keep public portfolio claims accurate and update the related test fixtures when project names, links or skills change.
