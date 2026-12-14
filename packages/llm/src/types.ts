export interface GenerateRequest {
    prompt: string;
    systemPrompt?: string;
    temperature?: number;
    maxTokens?: number;
}

export interface GenerateResponse {
    content: string;
    model: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
    };
    durationMs: number;
}

export interface LLMProvider {
    generate(request: GenerateRequest): Promise<GenerateResponse>;
}