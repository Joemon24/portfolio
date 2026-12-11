
# Joemon Joy | AI Engineer

[Live Portfolio](https://joemon24.github.io/portfolio/) · [Ask Ryu](https://joemon24.github.io/portfolio/#contact) · [Logly Simulation Lab](https://joemon24.github.io/Logly/lab.html)

A neo-brutalist engineering portfolio showcasing AI agents, LLM evaluations, retrieval systems, and backend engineering projects.

Built with pixel typography, light and dark themes, interactive project case studies, a downloadable resume, and an AI-powered portfolio assistant.

## Features

- Responsive neo-brutalist interface with light and dark themes.
- Interactive engineering project case studies.
- Ryu, an AI-powered portfolio assistant.
- Evidence-grounded responses with source attribution.
- Interactive Logly incident recovery simulation.
- Downloadable resume and professional profile links.
- Automated testing and deployment through GitHub Actions.

## Ryu — AI Portfolio Assistant

Ryu is an interactive assistant that helps visitors explore my professional experience, technical skills, and engineering projects.

The assistant supports two execution modes:

- **Local mode:** Credential-free keyword matching and predefined actions.
- **AI mode:** LLM-powered responses grounded in curated, publicly available professional information.

Visitors can enable or disable AI responses through Settings.

### Architecture

Ryu uses a curated knowledge base defined in [facts.json](facts.json).

The model returns structured fact identifiers or allowlisted actions with validated arguments. Responses are rendered using verified facts and linked to their original sources.

All actions execute through a local action registry rather than unrestricted model-generated commands.

### Reliability and Security

- Structured model outputs and argument validation.
- Allowlisted actions and controlled execution.
- Request validation, rate limiting, and timeout handling.
- Server-side API credential management.
- Graceful fallback to local functionality during provider failures.
- Explicit user confirmation for clipboard actions.
- Source-grounded responses using curated professional information.

The assistant does not perform live profile lookups or upload resume files to the model provider.

## Agent Evaluations

Ryu includes automated evaluations to assess response quality, action selection, and reliability.

The evaluation framework uses separate baseline and held-out question sets:

- [Baseline evaluation dataset](tests/questions.json)
- [Held-out evaluation dataset](tests/held-out.json)

Evaluation metrics include:

- Semantic pass rate.
- Request failure rate.
- p50 and p95 response latency.
- Structured output validation.
- Action execution correctness.

Run offline tests:

```bash
npm test
```

Run LLM evaluations using a configured Groq API key:

```bash
npm run eval -- --groq
```

Run end-to-end evaluations against a deployed agent endpoint:

```bash
npm run eval -- --worker https://YOUR_WORKER_URL/agent
npm run eval -- --worker https://YOUR_WORKER_URL/agent --held-out
```

## Local Development

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open:

```text
http://127.0.0.1:8765/
```

To build and preview the production version:

```bash
npm run build
npm run preview
```

Alternatively, serve the generated static files:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

## Optional AI Configuration

The portfolio works without AI credentials through its local assistant mode.

To enable LLM-powered responses, configure the Groq API key as a server-side secret and deploy the agent backend.

Set the GitHub Actions repository variable `PORTFOLIO_AGENT_WORKER_URL` to the deployed HTTPS agent endpoint and rebuild the portfolio.

API credentials remain on the server and are never included in the browser build.

## Deployment

The portfolio is deployed through GitHub Actions and GitHub Pages.

Changes merged into `main` trigger the deployment workflow, which:

1. Installs dependencies.
2. Runs automated tests.
3. Builds the production site.
4. Publishes the generated `dist/` directory.

## Acknowledgements

- Geist typography is distributed under the SIL Open Font License.
- Custom pixel lettering is used for the portfolio branding.
- React Bits component licensing is available in [REACT-BITS-LICENSE.txt](components/REACT-BITS-LICENSE.txt).

## Connect

- [Portfolio](https://joemon24.github.io/portfolio/)
- [GitHub](https://github.com/Joemon24)
- [LinkedIn](https://linkedin.com/in/joemon24)
- [Resume](https://joemon24.github.io/portfolio/assets/Joemon-Joy-Resume.pdf)

