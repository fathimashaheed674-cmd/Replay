"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { SampleDataButton } from "@/components/SampleDataButton";
import { VinylLogo } from "@/components/VinylLogo";
import { useReplay } from "@/context/ReplayContext";
import { cleanHistory } from "@/lib/parse";
import { readSpotifyFiles } from "@/lib/readUpload";
import { generateSampleHistory } from "@/lib/sampleData";

export function UploadZone() {
  const router = useRouter();
  const { setEntries } = useReplay();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    setError(null);
    setIsLoading(true);

    try {
      const files = Array.from(fileList);
      const rawEntries = await readSpotifyFiles(files);
      const cleaned = cleanHistory(rawEntries);

      if (cleaned.length === 0) {
        throw new Error(
          "No music plays over 30 seconds were found in that file."
        );
      }

      setEntries(cleaned);
      router.push("/dashboard");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong reading your file. Please try again.";
      setError(message);
      setIsLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoading) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (isLoading) return;
    void processFiles(e.dataTransfer.files);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    void processFiles(e.target.files);
    // Reset input value so selecting the same file again still triggers onChange
    e.target.value = "";
  };

  const handleBrowseClick = () => {
    if (isLoading) return;
    inputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isLoading) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  const handleDownloadSample = () => {
    const sample = generateSampleHistory();
    const blob = new Blob([JSON.stringify(sample)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Streaming_History_Audio_sample.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {error && (
        <div
          role="alert"
          className="bg-mustard border-2 border-ink rounded-[12px] shadow-hard px-4 py-3 text-ink text-sm font-medium"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col lg:flex-row lg:items-stretch gap-4">
        {/* Record-sleeve drag-and-drop zone */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload Spotify Extended Streaming History .zip or .json files"
          onClick={handleBrowseClick}
          onKeyDown={handleKeyDown}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex-1 rounded-[12px] border-2 p-5 sm:p-6 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
            isDragOver
              ? "bg-paper border-dashed border-tomato shadow-hard-lg -translate-x-0.5 -translate-y-0.5"
              : "bg-paper border-dashed border-ink shadow-hard hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".zip,.json,application/zip,application/json"
            multiple
            onChange={handleInputChange}
            className="sr-only"
          />

          {isLoading ? (
            <div className="flex items-center gap-4 py-2">
              <VinylLogo
                size={48}
                className="shrink-0 animate-[spin_3s_linear_infinite]"
              />
              <div className="space-y-1">
                <p className="font-serif font-bold text-lg text-ink">
                  Dropping the needle...
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
                  Reading your Spotify history
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="font-serif font-bold text-lg sm:text-xl text-ink">
                  {isDragOver
                    ? "Drop your Spotify file here"
                    : "Drop your Spotify .zip or .json"}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
                  Or click to browse · Multiple files supported
                </p>
              </div>
              <span className="self-start sm:self-center shrink-0 font-mono text-xs uppercase tracking-[0.14em] bg-paper-dark border-2 border-ink rounded-full px-3 py-1.5 text-ink">
                Choose files
              </span>
            </div>
          )}
        </div>

        {/* Try with sample data button beside the upload zone */}
        <div className="flex items-stretch shrink-0">
          <SampleDataButton />
        </div>
      </div>

      {/* Privacy note + sample download link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
        <p className="font-mono text-xs text-ink/80">
          Your file is processed in your browser. Nothing is uploaded.
        </p>

        <button
          type="button"
          onClick={handleDownloadSample}
          className="self-start sm:self-auto cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-tomato transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Download sample file
        </button>
      </div>
    </div>
  );
}
