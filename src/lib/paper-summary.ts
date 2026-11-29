import { z } from "zod";

export const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB

export const paperSummarySchema = z.object({
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).min(1),
  problem: z.string().min(1),
  method: z.string().min(1),
  dataset: z.string().min(1),
  results: z.string().min(1),
  limitations: z.string().min(1),
  keyTakeaways: z.array(z.string().min(1)).length(5),
});

export type PaperSummary = z.infer<typeof paperSummarySchema>;

export type SummarizePaperResult =
  | { ok: true; summary: PaperSummary }
  | { ok: false; error: string };

export function validatePdfFile(file: {
  name: string;
  type: string;
  size: number;
}): string | null {
  const isPdfMime = file.type === "application/pdf";
  const isPdfExt = file.name.toLowerCase().endsWith(".pdf");
  if (!isPdfMime && !isPdfExt) {
    return "Please upload a PDF file (.pdf).";
  }
  if (file.size <= 0) {
    return "The selected PDF file is empty.";
  }
  if (file.size > MAX_PDF_BYTES) {
    return "PDF is too large. Please upload a file under 15 MB.";
  }
  return null;
}