* Added llm provider abstraction in front of the ollama provider
* Added ollama-provider to make sure we control how we request to ollama and how we get the reponse back
* Made sure we add temperature, maxTokens in configuration to control randomness and output
* Made first request to ollama via the app and got response back.

```
pnpm dev:api

> parallax@1.0.0 dev:api /Users/saar/Projects/parallax
> tsx apps/api/src/main.ts


Parallax Response:

An API Gateway acts as a single entry point for all client requests, routing them to the appropriate backend services while hiding internal infrastructure details. It enforces security policies such as authentication, authorization, and rate limiting to protect downstream systems from abuse. Additionally, it handles cross-cutting concerns like request transformation, logging, and caching to optimize performance and simplify service management.

Metrics:

{
  model: 'qwen3.5:9b',
  usage: { promptTokens: 35, completionTokens: 72 },
  durationMs: 1045.187125
}
```