import { GatewayError, generateResponse } from "@lovable.dev/ai-gateway";
import { paperSummarySchema, type SummarizePaperResult } from "./paper-summary";

const SUMMARY_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "title",
    "authors",
    "problem",
    "method",
    "dataset",
    "results",
    "limitations",
    "keyTakeaways",
  ],
  properties: {
    title: {
      type: "string",
      description: "The full title of the research paper.",
    },
    authors: {
      type: "array",
      items: { type: "string" },
      description:
        "List of author names as printed on the paper. If authors are not listed, return ['Not specified in paper'].",
    },
    problem: {
      type: "string",
      description: "Simple-language explanation of the problem the paper tries to solve.",
    },
    method: {
      type: "string",
      description: "Simple-language explanation of the method, model, or approach used.",
    },
    dataset: {
      type: "string",
      description:
        "Simple-language description of the dataset(s) or experimental setup used. Mention clearly if no dataset is used.",
    },
    results: {
      type: "string",
      description: "Simple-language summary of the main findings and quantitative results.",
    },
    limitations: {
      type: "string",
      description: "Simple-language summary of the limitations or open challenges noted in the paper.",
    },
    keyTakeaways: {
      type: "array",
      items: { type: "string" },
      minItems: 5,
      maxItems: 5,
      description: "Exactly 5 concise, student-friendly key takeaways from the paper.",
    },
  },
} as const;

function extractOutputText(
  output: ReadonlyArray<{
    type?: string;
    content?: ReadonlyArray<{ type?: string; text?: string; refusal?: string }>;
  }>,
): { text: string | null; refusal: string | null } {
  for (const item of output) {
    if (item.type !== "message" || !Array.isArray(item.content)) continue;
    for (const part of item.content) {
      if (part.type === "refusal" && typeof part.refusal === "string") {
        return { text: null, refusal: part.refusal };
      }
      if (part.type === "output_text" && typeof part.text === "string" && part.text.trim()) {
        return { text: part.text, refusal: null };
      }
    }
  }
  return { text: null, refusal: null };
}

export async function summarizePaperPdf(params: {
  filename: string;
  base64Pdf: string;
}): Promise<SummarizePaperResult> {
  try {
    const response = await generateResponse({
      model: "openai/gpt-6-astra",
      instructions:
        "You are a helpful academic tutor who explains research papers in clear, simple English for university students. Ground every statement strictly in the uploaded PDF. Avoid unexplained jargon, keep each section concise (2-4 sentences), and provide exactly 5 distinct key takeaways.",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_file",
              filename: params.filename,
              file_data: `data:application/pdf;base64,${params.base64Pdf}`,
            },
            {
              type: "input_text",
              text: "Read this research paper PDF and summarize it in simple words into: Title, Authors, Problem, Method used, Dataset, Results, Limitations, and exactly 5 key takeaways.",
            },
          ],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "paper_summary",
          strict: true,
          schema: SUMMARY_JSON_SCHEMA,
        },
      },
    });

    const { text, refusal } = extractOutputText(
      response.output as ReadonlyArray<{
        type?: string;
        content?: ReadonlyArray<{ type?: string; text?: string; refusal?: string }>;
      }>,
    );

    if (refusal) {
      return { ok: false, error: `The AI could not summarize this file: ${refusal}` };
    }
    if (!text) {
      return {
        ok: false,
        error: "Could not read a summary from the AI response. Please try another PDF.",
      };
    }

    const parsed = paperSummarySchema.safeParse(JSON.parse(text));
    if (!parsed.success) {
      console.error("Invalid paper summary payload:", parsed.error.flatten());
      return {
        ok: false,
        error: "The summary format was incomplete. Please try again.",
      };
    }

    return { ok: true, summary: parsed.data };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("AI Gateway error:", {
        code: error.code,
        httpStatus: error.httpStatus,
        ids: error.ids,
      });
      if (error.httpStatus === 429) {
        return {
          ok: false,
          error: "Too many requests right now. Please wait a moment and try again.",
        };
      }
      if (error.httpStatus === 402) {
        return {
          ok: false,
          error: "AI credits are currently exhausted. Please check your workspace credits.",
        };
      }
      return {
        ok: false,
        error: "Unable to summarize this PDF right now. Make sure it is a valid, readable PDF.",
      };
    }
    console.error("Unexpected summarizePaperPdf error:", error);
    return {
      ok: false,
      error: "Something went wrong while analyzing the PDF. Please try again.",
    };
  }
}