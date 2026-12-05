"use client";

import { useRouter } from "next/navigation";
import { useReplay } from "@/context/ReplayContext";
import { cleanHistory } from "@/lib/parse";
import { generateSampleHistory } from "@/lib/sampleData";

export function SampleDataButton() {
  const router = useRouter();
  const { setEntries } = useReplay();

  const handleClick = () => {
    const raw = generateSampleHistory();
    const cleaned = cleanHistory(raw);
    setEntries(cleaned);
    router.push("/dashboard");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full lg:w-auto cursor-pointer bg-tomato text-paper font-sans font-semibold text-base px-6 py-3.5 rounded-[12px] border-2 border-ink shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      Try with sample data
    </button>
  );
}
