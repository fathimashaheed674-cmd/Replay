import { VinylLogo } from "@/components/VinylLogo";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-between px-4 py-8 sm:px-8 sm:py-12">
      <div className="w-full max-w-[1100px] mx-auto flex-1 flex flex-col justify-between gap-12">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-3">
            <VinylLogo size={36} />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink font-medium">
              Replay · v0.1
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] bg-paper-dark border-2 border-ink rounded-full px-3 py-1">
            Client-side only
          </span>
        </header>

        {/* Hero record-sleeve card */}
        <section className="my-auto">
          <div className="bg-paper-dark border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-10 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
              <div className="flex-1 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/80">
                  Spotify Extended Streaming History
                </p>

                <h1 className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-ink">
                  Replay
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-ink max-w-xl">
                  Dig into your own Spotify listening history anytime — privately in your
                  browser, with no server upload and no login.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    className="cursor-pointer bg-tomato text-paper font-sans font-semibold text-base px-6 py-3.5 rounded-[12px] border-2 border-ink shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    Try with sample data
                  </button>

                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink/75">
                    Nothing leaves your device
                  </span>
                </div>
              </div>

              {/* Signature vinyl disc mark */}
              <div className="flex justify-center md:justify-end shrink-0">
                <div className="bg-paper border-2 border-ink rounded-[12px] shadow-hard p-6 sm:p-8 flex flex-col items-center gap-3">
                  <VinylLogo size={140} className="w-28 h-28 sm:w-36 sm:h-36" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                    Side A · 33 RPM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer note */}
        <footer className="border-t-2 border-ink pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/80">
            Project foundation ready
          </p>
          <p className="font-mono text-xs text-ink/75">
            Fraunces · DM Sans · DM Mono
          </p>
        </footer>
      </div>
    </main>
  );
}
