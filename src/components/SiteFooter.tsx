import Image from "next/image";

const links = [
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Canvas", href: "/canvas" },
];

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden bg-transparent px-4 pb-0 pt-24 sm:px-6 lg:px-8 lg:pt-32 2xl:px-12"
    >
      {/* Ambient color */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-100 w-100 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(135,76,255,0.10),rgba(113,183,255,0.05),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1800px]">
        {/* Top divider */}
        <div className="border-t border-white/8 pt-14 lg:pt-20">
          {/* =========================================
              MAIN CTA
          ========================================== */}
          <div className="relative">
            <div className="relative z-10 max-w-275">
              <h2
                className="
                  text-[clamp(3.5rem,8.5vw,8.5rem)]
                  font-medium
                  leading-[0.84]
                  tracking-[-0.075em]
                  text-[#f5f5f5]
                "
              >
                <span className="flex items-center gap-4 sm:gap-6 lg:gap-7">
                  <Image
                    src="/Images/vhi pic.jpg"
                    alt="Vhi"
                    width={104}
                    height={104}
                    className="
                      h-14
                      w-14
                      shrink-0
                      rounded-full
                      border
                      border-white/15
                      object-cover
                      shadow-[0_0_30px_rgba(135,76,255,0.18)]
                      sm:h-20
                      sm:w-20
                      lg:h-24
                      lg:w-24
                    "
                  />
                  Let&apos;s create
                </span>

                <span
                  className="
                    mt-3
                    block
                    bg-[linear-gradient(100deg,#70757b_15%,#a987ff_55%,#8bcaff_90%)]
                    bg-clip-text
                    text-transparent
                    sm:mt-5
                  "
                >
                  and connect.
                </span>
              </h2>

              <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-md text-sm leading-relaxed text-[#92999f]">
                  Available for thoughtful digital products, creative systems,
                  and full-stack builds.
                </p>
              </div>
            </div>

            {/* Orb */}
            <div
              className="
                pointer-events-none
                absolute
                right-[3%]
                top-1/2
                hidden
                h-32
                w-32
                -translate-y-1/2
                rounded-full
                bg-[conic-gradient(from_210deg,#874cff,#b68cff,#71b7ff,#f1f4ff,#874cff)]
                p-px
                opacity-60
                shadow-[0_0_25px_rgba(120,141,255,0.5),0_0_70px_rgba(135,76,255,0.18)]
                md:block
                lg:h-40
                lg:w-40
              "
            >
              <div className="h-full w-full rounded-full bg-[#07090b]" />
            </div>
          </div>

          {/* =========================================
              INFORMATION
          ========================================== */}
          <div
            className="
              mt-24
              grid
              gap-10
              border-t
              border-white/[0.07]
              py-9
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {/* Contact */}
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-[#656c72]">
                Get in touch
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href="mailto:vhiangenae0502@gmail.com"
                  className="w-fit text-sm text-[#c9ced2] transition-colors hover:text-white"
                >
                  vhiangenae0502@gmail.com
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-fit items-center gap-1.5 text-sm text-[#92999f] transition-colors hover:text-white"
                >
                  LinkedIn
                  <span className="text-[#8f6cff] transition-colors group-hover:text-[#9fd8ff]">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-[#656c72]">
                Explore
              </p>

              <nav className="mt-4 flex flex-col gap-2.5">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="
                      group
                      flex
                      w-fit
                      items-center
                      gap-2
                      text-sm
                      text-[#92999f]
                      transition-colors
                      hover:text-white
                    "
                  >
                    <span className="h-px w-0 bg-linear-to-r from-[#874cff] to-[#71b7ff] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Availability */}
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-[#656c72]">
                Available for
              </p>

              <p className="mt-4 max-w-[24ch] text-sm leading-relaxed text-[#92999f]">
                Full-stack development, product design, and creative systems.
              </p>
            </div>

            {/* Location */}
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-[#656c72]">
                Based in
              </p>

              <p className="mt-4 text-sm text-[#92999f]">
                Metro Manila, Philippines
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8f6cff] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9fd8ff]" />
                </span>

                <span className="text-[0.55rem] uppercase tracking-[0.15em] text-[#656c72]">
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>

          {/* =========================================
              BOTTOM META
          ========================================== */}
          <div
            className="
              flex
              flex-col
              gap-3
              border-t
              border-white/5
              py-5
              text-[0.55rem]
              uppercase
              tracking-[0.15em]
              text-[#555c61]
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <span>© {new Date().getFullYear()} Eveeon</span>

            <span className="flex items-center gap-2">
              <span className="h-px w-5 bg-linear-to-r from-[#874cff] to-[#71b7ff]" />
              Crafted with curiosity
            </span>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="transition-colors hover:text-[#9fa7ad] bg-transparent border-none cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          GIANT WORDMARK
      ========================================== */}
      <div className="relative mt-10 h-[clamp(10rem,22vw,22rem)] overflow-hidden">
        {/* subtle color glow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(135,76,255,0.10),rgba(113,183,255,0.05),transparent_70%)] blur-3xl" />

        <div
          className="
            absolute
    bottom-[-0.17em]
    left-1/2
    -translate-x-1/2
    whitespace-nowrap
    text-[clamp(8rem,25vw,27rem)]
    font-medium
    uppercase
    leading-[0.68]
    tracking-[-0.095em]
    text-[#A9A9A9]
    opacity-90
          "
        >
          EVIEON
        </div>

        <span
          className="
            absolute
            bottom-6
            right-5
            text-[clamp(2rem,4vw,4rem)]
            leading-none
            text-[#c8c8c6]/50
            sm:right-8
            lg:right-12
          "
        >
          ©
        </span>
      </div>
    </footer>
  );
}
