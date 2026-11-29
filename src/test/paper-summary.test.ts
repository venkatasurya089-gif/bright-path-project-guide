import { describe, expect, it } from "vitest";
import {
  MAX_PDF_BYTES,
  paperSummarySchema,
  validatePdfFile,
} from "../lib/paper-summary";

describe("validatePdfFile", () => {
  it("accepts a valid PDF file within the size limit", () => {
    expect(
      validatePdfFile({ name: "attention.pdf", type: "application/pdf", size: 250_000 }),
    ).toBeNull();
  });

  it("rejects non-PDF files", () => {
    expect(
      validatePdfFile({ name: "notes.txt", type: "text/plain", size: 1024 }),
    ).toMatch(/PDF/i);
  });

  it("rejects empty files", () => {
    expect(
      validatePdfFile({ name: "empty.pdf", type: "application/pdf", size: 0 }),
    ).toMatch(/empty/i);
  });

  it("rejects PDFs larger than 15 MB", () => {
    expect(
      validatePdfFile({
        name: "huge.pdf",
        type: "application/pdf",
        size: MAX_PDF_BYTES + 1,
      }),
    ).toMatch(/15 MB/i);
  });
});

describe("paperSummarySchema", () => {
  it("requires title, authors, 5 summary sections, and exactly 5 key takeaways", () => {
    const valid = {
      title: "Attention Is All You Need",
      authors: ["Ashish Vaswani", "Noam Shazeer"],
      problem: "Recurrent models are slow to train because they process words one by one.",
      method: "Replaces recurrence with self-attention layers in a Transformer architecture.",
      dataset: "WMT 2014 English-to-German and English-to-French translation datasets.",
      results: "Achieved 28.4 BLEU on English-to-German while training much faster.",
      limitations: "Self-attention memory grows quadratically with sequence length.",
      keyTakeaways: [
        "Self-attention removes the need for recurrent layers.",
        "Parallel training drastically reduces training time.",
        "Multi-head attention captures different relationships at once.",
        "Positional encodings preserve word order.",
        "The Transformer became the basis for modern LLMs.",
      ],
    };
    expect(paperSummarySchema.safeParse(valid).success).toBe(true);
    expect(
      paperSummarySchema.safeParse({ ...valid, keyTakeaways: valid.keyTakeaways.slice(0, 4) })
        .success,
    ).toBe(false);
  });
});