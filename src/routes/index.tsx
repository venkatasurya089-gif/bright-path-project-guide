import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { FileText, Loader2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { summarizePaper } from "@/lib/summarize-paper.functions";
import { validatePdfFile, type PaperSummary } from "@/lib/paper-summary";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PaperBrief — AI Research Paper Summarizer" },
      {
        name: "description",
        content:
          "Upload a research paper PDF to get the title, authors, plain-language breakdown of problem, method, dataset, results, limitations, and 5 key takeaways.",
      },
      { property: "og:title", content: "PaperBrief — AI Research Paper Summarizer" },
      {
        property: "og:description",
        content:
          "Upload a research paper PDF to get the title, authors, plain-language breakdown of problem, method, dataset, results, limitations, and 5 key takeaways.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPaperSummarizer,
});

const SUMMARY_SECTIONS = [
  { key: "problem", index: "01", label: "Problem" },
  { key: "method", index: "02", label: "Method Used" },
  { key: "dataset", index: "03", label: "Dataset" },
  { key: "results", index: "04", label: "Results" },
  { key: "limitations", index: "05", label: "Limitations" },
] as const;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIndex = result.indexOf(",");
      if (commaIndex === -1) {
        reject(new Error("Could not encode PDF file."));
        return;
      }
      resolve(result.slice(commaIndex + 1));
    };
    reader.onerror = () => reject(new Error("Could not read PDF file."));
    reader.readAsDataURL(file);
  });
}

function ResearchPaperSummarizer() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const runSummarizePaper = useServerFn(summarizePaper);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [summary, setSummary] = useState<PaperSummary | null>(null);

  function pickFile(file: File | undefined) {
    if (!file) return;
    const validationError = validatePdfFile(file);
    if (validationError) {
      setErrorMessage(validationError);
      setSelectedFile(null);
      return;
    }
    setErrorMessage(null);
    setSummary(null);
    setSelectedFile(file);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    pickFile(event.target.files?.[0]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    pickFile(event.dataTransfer.files?.[0]);
  }

  function handleClear() {
    setSelectedFile(null);
    setSummary(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSummarize() {
    if (!selectedFile || isLoading) return;
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const base64Pdf = await readFileAsBase64(selectedFile);
      const response = await runSummarizePaper({
        data: { filename: selectedFile.name, base64Pdf },
      });

      if (!response.ok) {
        setErrorMessage(response.error);
        return;
      }
      setSummary(response.summary);
    } catch {
      setErrorMessage("Could not connect to the summarizer. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-paper-surface">
        <div className="mx-auto flex max-w-3xl items-baseline justify-between gap-4 px-5 py-6 sm:px-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              AI Research Paper Summarizer
            </p>
            <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              PaperBrief
            </h1>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            Understand any research paper in plain words
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
        <section aria-labelledby="upload-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="upload-heading" className="text-base font-semibold text-foreground">
              Upload Research Paper (PDF)
            </h2>
            <span className="font-mono text-xs text-muted-foreground">PDF up to 15 MB</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-label="Upload research paper PDF"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-4 py-8 text-center transition-colors ${
              isDragging
                ? "border-primary bg-accent-soft"
                : "border-input bg-muted/40 hover:border-primary/60 hover:bg-muted/70"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleInputChange}
              className="sr-only"
              aria-label="Research paper PDF file"
            />
            <Upload className="h-6 w-6 text-primary" aria-hidden="true" />
            <p className="mt-2.5 text-sm font-medium text-foreground">
              Drop a research paper PDF here, or click to browse
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Extracts title, authors, 5-part summary, and 5 key takeaways
            </p>
          </div>

          {selectedFile ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-muted/50 px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {selectedFile.name}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={handleClear} disabled={isLoading}>
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear
                </Button>
                <Button type="button" onClick={handleSummarize} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Summarizing…
                    </>
                  ) : (
                    "Summarize Paper"
                  )}
                </Button>
              </div>
            </div>
          ) : null}

          {errorMessage ? (
            <p
              role="alert"
              className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
            >
              {errorMessage}
            </p>
          ) : null}
        </section>

        {isLoading ? (
          <section
            aria-live="polite"
            className="mt-8 rounded-lg border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">Reading research paper…</p>
                <p className="text-xs text-muted-foreground">
                  Breaking down the problem, method, dataset, results, limitations, and takeaways.
                </p>
              </div>
            </div>
          </section>
        ) : null}

        {summary && !isLoading ? (
          <article className="mt-8 space-y-8" aria-label="Research paper summary">
            <section className="border-b border-border pb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Paper Overview
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                {summary.title}
              </h2>
              <p className="mt-2.5 text-sm text-paper-ink-muted">
                <span className="font-medium text-foreground">Authors: </span>
                {summary.authors.join(", ")}
              </p>
            </section>

            <section aria-labelledby="breakdown-heading">
              <h3
                id="breakdown-heading"
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
              >
                Plain-Language Summary
              </h3>
              <div className="mt-4 divide-y divide-border rounded-lg border border-border bg-card">
                {SUMMARY_SECTIONS.map((section) => (
                  <div key={section.key} className="grid gap-2 p-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-primary">{section.index}</span>
                      <h4 className="text-sm font-semibold text-foreground">{section.label}</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {summary[section.key]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="takeaways-heading">
              <h3
                id="takeaways-heading"
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
              >
                5 Key Takeaways
              </h3>
              <ol className="mt-4 space-y-3 rounded-lg border border-border bg-card p-5 sm:p-6">
                {summary.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-baseline gap-3.5 text-sm leading-relaxed">
                    <span className="font-mono text-xs font-medium text-primary">
                      {idx + 1}.
                    </span>
                    <span className="text-foreground/90">{takeaway}</span>
                  </li>
                ))}
              </ol>
            </section>
          </article>
        ) : null}
      </main>
    </div>
  );
}
