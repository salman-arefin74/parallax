import { createServer } from "node:http";
import { OllamaProvider } from "@parallax/llm";
import { config } from "./config.js";

const llm = new OllamaProvider({
  baseUrl: config.llm.baseUrl,
  model: config.llm.model,
  timeoutMs: config.llm.timeoutMs,
});

const MAX_BODY_SIZE = 1000000;

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify({ status: "ok" }));
      return;
    }

    if (req.method === "POST" && req.url === "/generate") {
      let body = "";

      for await (const chunk of req) {
        body += chunk.toString();

        if (Buffer.byteLength(body, "utf8") > MAX_BODY_SIZE) {
          res.writeHead(413, {
            "Content-Type": "application/json",
          });

          res.end(JSON.stringify({ error: "Request body too large." }));

          return;
        }
      }

      let input: {
        prompt?: string;
        systemPrompt?: string;
      };

      try {
        input = JSON.parse(body);
      } catch {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });

        res.end(
          JSON.stringify({
            error: "Invalid JSON request body.",
          })
        );

        return;
      }

      if (!input.prompt || typeof input.prompt !== "string") {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });

        res.end(
          JSON.stringify({
            error: "A valid prompt is required.",
          })
        );

        return;
      }

      const result = await llm.generate({
        prompt: input.prompt,
        systemPrompt: input.systemPrompt,
      });

      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify(result));
      return;
    }

    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        error: "Route not found.",
      })
    );
  } catch (error) {
    console.error("Request failed:", error);

    const isTimeout = error instanceof Error && error.name === "TimeoutError";

    const statusCode = isTimeout ? 504 : 500;

    res.writeHead(statusCode, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        error: isTimeout
          ? "LLM provider request timed out."
          : "Internal server error.",
      })
    );
  }
});

server.listen(config.port, () => {
  console.log(`Parallax API listening on http://localhost:${config.port}`);
});
