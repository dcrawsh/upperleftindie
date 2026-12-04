import { afterEach, describe, expect, it, vi } from "vitest";
import {
  asEnhancedReply,
  enhanceReply,
  ReplyEnhancerError,
} from "./reply-enhancer";

function mockFetch(response: unknown, ok = true, status = 200) {
  const fetchMock = vi.fn(async () => ({
    ok,
    status,
    json: async () => response,
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function responseWith(value: unknown) {
  return {
    status: "completed",
    output: [
      {
        type: "message",
        content: [{ type: "output_text", text: JSON.stringify(value) }],
      },
    ],
  };
}

const input = {
  contactName: "Maya",
  artistName: "Harbor Static",
  trackTitle: "Sunroom",
  subject: "Harbor Static added",
  message: "Hi Maya,\n\nI added your track.\n\nCheers,\nUpper Left Indie",
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("asEnhancedReply", () => {
  it("trims a valid enhanced reply", () => {
    expect(
      asEnhancedReply({ subject: "  Added  ", message: "  Thanks!  " })
    ).toEqual({ subject: "Added", message: "Thanks!" });
  });

  it("rejects missing and oversized output", () => {
    expect(() => asEnhancedReply({ subject: "Added" })).toThrow(
      ReplyEnhancerError
    );
    expect(() =>
      asEnhancedReply({ subject: "Added", message: "x".repeat(4001) })
    ).toThrow(/invalid enhanced reply/);
  });
});

describe("enhanceReply", () => {
  it("requires the OpenAI API key", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");

    await expect(enhanceReply(input)).rejects.toThrow(/OPENAI_API_KEY/);
  });

  it("uses the Responses API with the cost-efficient default model", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = mockFetch(
      responseWith({ subject: "Added", message: "Thanks for sharing this." })
    );

    const result = await enhanceReply(input);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    const body = JSON.parse(String(init.body));

    expect(url).toBe("https://api.openai.com/v1/responses");
    expect(body.model).toBe("gpt-6-luna");
    expect(body.reasoning).toEqual({ effort: "none" });
    expect(body.store).toBe(false);
    expect(body.text.format).toMatchObject({
      type: "json_schema",
      name: "enhanced_reply",
      strict: true,
    });
    expect(result).toEqual({
      subject: "Added",
      message: "Thanks for sharing this.",
      model: "gpt-6-luna",
    });
  });

  it("surfaces rate limits with a retryable status", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    mockFetch({ error: { message: "rate limit" } }, false, 429);

    await expect(enhanceReply(input)).rejects.toMatchObject({ status: 429 });
  });
});
