import HeroCube from "@/components/HeroCube";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-svh scroll-mt-20 overflow-hidden"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(191,227,255,0.09),transparent_25%),radial-gradient(circle_at_15%_30%,rgba(245,215,110,0.07),transparent_28%),radial-gradient(circle_at_85%_70%,rgba(167,107,255,0.05),transparent_30%)]" />

        {/* Subtle bottom fade into Works */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-b from-transparent to-[#07090b]" />
      </div>

      <div className="relative z-10 mx-auto min-h-svh w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Cube */}
        <div className="absolute inset-0 flex items-center justify-center pb-4 pt-12">
          <HeroCube />
        </div>

        {/* Hero copy */}
        <div className="absolute bottom-[14%] left-6 z-20 max-w-[320px] lg:left-10">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d0d0d0] sm:text-[0.75rem]">
                Transforming complexity
              </p>

              <h1 className="text-[clamp(2rem,3.5vw,4rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[#f5f5f5]">
                into clarity.
              </h1>
            </div>

            <a
              href="#work"
              className="inline-flex rounded-full border border-white/60 bg-transparent px-5 py-3 text-[0.75rem] font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#07090b]"
            >
              Explore Work
            </a>
          </div>
        </div>

        {/* Location */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#d6d6d6] lg:left-10">
          <span className="inline-flex h-3 w-3 rounded-full bg-[#7fe7a5] shadow-[0_0_12px_rgba(127,231,165,0.9)]" />

          <span>
            Based in Philippines,
            <br />
            Metro Manila
          </span>
        </div>

        {/* Role */}
        <div className="absolute bottom-6 right-6 z-20 text-right text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#d6d6d6] lg:right-10">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101316]/80 text-lg text-white backdrop-blur-xl">
            ▣
          </div>

          <div>
            Full Stack Dev,
            <br />& Designer
          </div>
        </div>
      </div>
    </section>
  );
}
