import Image from "next/image";
import ProfilePortrait from "@/components/ProfilePortrait";

const skillTags = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Vercel",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-transparent"
    >
      {/* =====================================================
          BACKGROUND GLOW
      ====================================================== */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[20%] h-90 w-90 rounded-full bg-[#39eaff]/3 blur-[130px]" />
        <div className="absolute right-[8%] top-[32%] h-95 w-95 rounded-full bg-[#a76bff]/3 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-10 2xl:px-12">
        {/* =====================================================
            SKILLSET
        ====================================================== */}
        <div className="mb-32 lg:mb-36">
          {/* Skillset Logo */}
          <div className="mx-auto flex h-32 w-32 items-center justify-center">
            <Image
              src="/Images/skillset logo.png"
              alt="Skillset logo"
              width={128}
              height={128}
              className="h-full w-full object-contain"
            />
          </div>

          <p className="tech-text mt-3 text-center text-[0.7rem] uppercase tracking-[0.18em] text-[#8d949a]">
            My skillset
          </p>

          <h3 className="mt-2 text-center text-[clamp(2.1rem,4.5vw,4.5rem)] font-medium leading-[1.12] tracking-[-0.055em] text-[#f5f5f5]">
            The magic{" "}
            <span className="inline-block bg-linear-to-r from-[#bfe3ff] via-[#a76bff] to-[#7fe7a5] bg-clip-text pb-1 text-transparent">
              behind
            </span>
          </h3>

          {/* Skill Tags */}
          <div className="mx-auto mt-10 flex max-w-245 flex-wrap justify-center gap-3">
            {skillTags.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-white/10 bg-[#11151a]/80 px-4 py-2 text-sm text-[#c8ced4] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-sm transition hover:border-[#bfe3ff]/40 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* =====================================================
            ABOUT CONTENT
        ====================================================== */}
        <div className="mx-auto grid w-full max-w-295 items-center grid-cols-1 gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-14 xl:gap-16">
          {/* =================================================
              LEFT — TEXT
          ================================================== */}
          <div className="w-full max-w-150 justify-self-center lg:justify-self-end">
            <p className="tech-text text-[0.68rem] uppercase tracking-[0.18em] text-[#8d949a]">
              A little about me
            </p>

            <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4.8rem)] font-medium leading-[1.12] tracking-tighter text-[#f5f5f5]">
              Nice to meet you!
              <br />
              I&apos;m{" "}
              <span className="inline-block bg-linear-to-r from-[#bfe3ff] via-[#a76bff] to-[#7fe7a5] bg-clip-text px-1 leading-[1.05] text-transparent">
                Vhi
              </span>
            </h2>

            <div className="mt-8 space-y-7 text-[clamp(1rem,1.8vw,2rem)] leading-relaxed text-[#a9b0b6] lg:text-[1.5rem]">
              <p className="max-w-[50ch] text-[clamp(1rem,1.2vw,1.5rem)]">
                I am an aspiring full-stack developer and product designer,
                passionate about creating thoughtful, modern, and user-friendly
                digital experiences.
              </p>

              <p className="max-w-[50ch] text-[clamp(1rem,1.2vw,1.5rem)]">
                As a fourth-year Computer Science student, I enjoy combining
                technology, creativity, and design to turn ideas into functional
                and meaningful products.
              </p>
            </div>

            {/* Button */}
            <a
              href="/about"
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#0e1216]/80 px-5 py-2.5 text-sm font-medium text-[#dfe4e8] backdrop-blur-md transition hover:border-[#bfe3ff]/60 hover:text-white"
            >
              Dive in deeper
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-xs">
                →
              </span>
            </a>
          </div>

          {/* =================================================
              RIGHT — PHOTO
          ================================================== */}
          <div className="relative mx-auto w-full max-w-105 justify-self-center lg:justify-self-start">
            {/* Outer frame */}
            <div className="absolute -inset-3 rounded-[2.2rem] border border-white/6 bg-[linear-gradient(160deg,rgba(22,35,54,0.62),rgba(13,18,24,0.9))] shadow-[0_28px_65px_rgba(0,0,0,0.5)]" />

            {/* Cyan glow */}
            <div className="absolute -left-5 -top-5 h-24 w-24 rounded-full bg-[#39eaff]/9 blur-3xl" />

            {/* Purple glow */}
            <div className="absolute -bottom-6 -right-4 h-24 w-24 rounded-full bg-[#a76bff]/10 blur-3xl" />

            {/* Portrait */}
            <div className="relative">
              <ProfilePortrait />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
