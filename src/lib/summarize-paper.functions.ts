import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { MAX_PDF_BYTES, type SummarizePaperResult } from "./paper-summary";
import { summarizePaperPdf } from "./summarize-paper.server";

// Base64 expands bytes by ~4/3.
const MAX_BASE64_LENGTH = Math.ceil((MAX_PDF_BYTES * 4) / 3) + 1024;

const summarizePaperInputSchema = z.object({
  filename: z.string().trim().min(1).max(255),
  base64Pdf: z.string().min(1).max(MAX_BASE64_LENGTH),
});

export const summarizePaper = createServerFn({ method: "POST" })
  .inputValidator((input) => summarizePaperInputSchema.parse(input))
  .handler(async ({ data }): Promise<SummarizePaperResult> => {
    return summarizePaperPdf({
      filename: data.filename,
      base64Pdf: data.base64Pdf,
    });
  });