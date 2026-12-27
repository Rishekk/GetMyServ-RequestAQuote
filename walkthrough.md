# Three-minute screen recording guide

| Time | On screen | Talking point |
| --- | --- | --- |
| 0:00–0:30 | Open the board and point to the three sample requests. | Explain the service-request flow. Point out one request with two quotes and one with zero. |
| 0:30–1:05 | Enter “Clean a studio”, Cleaning, 0 AED, Dubai. Submit, change the budget to 320.50, and submit again. | Show the field error and the successful post. The new request starts with zero quotes. |
| 1:05–1:30 | Filter to Moving, then Cleaning. Resize the browser to a phone viewport. | Show which requests remain and how the form and cards stack on a narrow screen. |
| 1:30–2:05 | Open api/router.js and prisma/schema.prisma. | Trace the form submission through Express validation to PostgreSQL. Explain the foreign key and how the list gets its quote counts. |
| 2:05–2:35 | Run npm test. With the app running, run node --test integration/http.js. | Explain a budget boundary test and show the HTTP checks for persistence and filtering. |
| 2:35–3:00 | Open README.md. | Show the Docker Compose command. Describe Codex’s contribution and the parts you personally reviewed and verified. |
