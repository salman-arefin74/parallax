import type {
    GenerateRequest,
    GenerateResponse,
    LLMProvider
} from "./types.js";

interface OllamaChatResponse {
    model: string;
    message: {
        role: string;
        content: string;
        thinking?: string;
    };
    prompt_eval_count?: number;
    eval_count?: number;
    total_duration?: number;
}

export interface OllamaProviderConfig {
    baseUrl: string;
    model: string;
}

export class OllamaProvider implements LLMProvider {
    private readonly baseUrl: string;
    private readonly model: string;

    constructor(config: OllamaProviderConfig){
        this.baseUrl = config.baseUrl.replace(/\/+$/, "");
        this.model = config.model;
    }

    async generate(request: GenerateRequest): Promise<GenerateResponse> {
        const startTime = performance.now();
        const messages = [];

        if(request.systemPrompt){
            messages.push({
                role: "system",
                content: request.systemPrompt
            });
        }

        messages.push({
            role: "user",
            content: request.prompt
        });

        const options: Record<string, number> = {};

        if (request.temperature !== undefined){
            options.temperature = request.temperature;
        }

        if (request.maxTokens !== undefined){
            options.num_predict = request.maxTokens;
        }

        const response = await fetch(`${this.baseUrl}/api/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: this.model,
                messages,
                think: false,
                stream: false,
                options
            })
        });

        if (!response.ok){
            const errorBody = await response.text();
            throw new Error(`Ollama request failed (${response.status}): ${errorBody}`);
        }

        const data = (await response.json()) as OllamaChatResponse;

        if (!data.message?.content) {
            throw new Error("Ollama returned an empty or invalid response.");
        }

        const elapsedMs = performance.now() - startTime;

        return {
        content: data.message.content,
        model: data.model,
        usage: {
            promptTokens: data.prompt_eval_count ?? 0,
            completionTokens: data.eval_count ?? 0,
        },
        durationMs: data.total_duration
            ? data.total_duration / 1000000
            : elapsedMs,
        };
    }
}