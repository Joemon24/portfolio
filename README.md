# Joemon Joy | AI Engineer

[Portfolio](https://joemon24.github.io/portfolio/) · [GitHub](https://github.com/Joemon24) · [LinkedIn](https://linkedin.com/in/joemon24) · [Resume](assets/Joemon-Joy-Resume.pdf)

Engineering case studies in AI agents, conversational workflows, retrieval and reliability. Pixel and Geist typography, light and dark themes, Ryu's companion interactions and the interactive Logly recovery simulation remain part of the portfolio.

## Selected work

| Project | Engineering focus |
|---|---|
| [Pingo](https://github.com/Joemon24/Pingo) | Structured support drafts, citation validation and human approval |
| [Oushad](https://github.com/Joemon24/Oushad) | Voice-first procurement, deterministic extraction and clarification |
| [FinAI](https://github.com/Joemon24/FinAI) | LangGraph, read-only MCP tools and synthetic risk evaluation |
| ARC | Hybrid retrieval, context budgets and tenant access |
| Logly | Distributed event processing and crash recovery |
| Emotion API | Bi-GRU classification and API inference |

Case studies link to repository evidence and distinguish prototypes, authored fixtures and synthetic data from production outcomes.

## Architecture

Vite builds static HTML, CSS and browser modules for GitHub Pages, with supplementary React components. Ryu uses [facts.json](facts.json) with source links. Its optional Worker selects fact IDs or validated allowlisted actions; the browser renders curated facts rather than model-generated prose.

Local commands and project answers work without credentials. Optional AI mode sends questions and curated public facts to Groq. Rate limits, a request deadline and server-side credentials bound the selector; failures return to local behavior. Clipboard actions require confirmation. No live profile lookup or resume upload occurs.

## Development and evaluation

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Preview: `http://127.0.0.1:8765/`. Offline tests cover structured output validation, the Worker boundary, local project knowledge, navigation and companion behavior. [Baseline](tests/questions.json) and [held-out](tests/held-out.json) datasets remain separate. Offline schema checks do not establish LLM semantic accuracy.

With an already configured server-side Groq credential and sufficient quota:

```sh
npm run eval -- --groq
npm run eval -- --groq --held-out
```

The evaluator reports semantic pass rate, request errors and latency. Keep credentials server-side. The browser receives only the public Worker endpoint configured through the Actions variable `PORTFOLIO_AGENT_WORKER_URL`.

## Deployment and licenses

The existing GitHub Actions workflow tests, builds and publishes `dist/` on updates to `main`. Worker changes require a separate deployment. Local builds do not publish anything.

Geist is distributed under the SIL Open Font License. Custom pixel lettering supplies the branding. See [React Bits licensing](components/REACT-BITS-LICENSE.txt).
