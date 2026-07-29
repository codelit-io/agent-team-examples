# Model Routing - LeadFlow: Inbound Lead Qualification Team

| Task | Provider | Model | Reason | Fallback |
| --- | --- | --- | --- | --- |
| Fast intake and classification | OpenRouter | Fast low-cost model | Keeps event-driven intake quick and inexpensive. | Gemini Flash class |
| Evidence-backed decision | Anthropic | Claude Sonnet class | Strong structured reasoning over the event and connected source. | OpenAI reasoning model |
| Structured handoff | OpenAI | GPT mini class | Produces compact, predictable output for people and result webhooks. | OpenRouter structured model |
