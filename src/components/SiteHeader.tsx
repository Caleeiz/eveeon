"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SiGithub, SiGmail } from "react-icons/si";

/* =========================================================
   CUSTOM BADGES
========================================================= */

const LinkedInBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`font-bold ${className}`}
    style={{ fontFamily: "Arial, sans-serif" }}
  >
    L
  </span>
);

const navItems = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Canvas", href: "/canvas" },
];

const EMAIL = "vhiangenae0502@gmail.com";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function subscribeToTheme(onThemeChange: () => void) {
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key !== "portfolio-theme") return;

    document.documentElement.classList.toggle(
      "light-mode",
      event.newValue === "light",
    );
    onThemeChange();
  };

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("light-mode");
}

function getServerThemeSnapshot() {
  return false;
}

const CONTACTS = [
  {
    name: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/vhiane-gulapa-9aa763346/",
    icon: LinkedInBadge,
    external: true,
  },
  {
    name: "GitHub",
    description: "View my projects",
    href: "https://github.com/Caleeiz",
    icon: SiGithub,
    external: true,
  },
];

export default function SiteHeader() {
  const pathname = usePathname();

  const [contactsOpen, setContactsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const lightMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const contactsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const isLightMode = savedTheme === "light";

    document.documentElement.classList.toggle("light-mode", isLightMode);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = () => {
    const nextLightMode =
      !document.documentElement.classList.contains("light-mode");

    document.documentElement.classList.toggle("light-mode", nextLightMode);
    window.localStorage.setItem(
      "portfolio-theme",
      nextLightMode ? "light" : "dark",
    );
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close contacts when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.target as Node)
      ) {
        setContactsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Copy email
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-6 sm:px-6 lg:px-8 2xl:px-12">
        {/* =====================================================
            LOGO
        ====================================================== */}

        <a
          href="/"
          className="flex items-center gap-4"
          aria-label="Evieon home"
        >
          <Image
            src="/Images/Evieion.png"
            alt="Evieon logo"
            width={40}
            height={40}
            className="logo-float h-10 w-10 rounded-full object-cover"
          />

          <div className="leading-none">
            <div className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#f5f5f5]">
              Evieon
            </div>

            <div className="mt-1 text-[0.55rem] uppercase tracking-[0.16em] text-[#b5b5b5]">
              Built with wonder
            </div>
          </div>
        </a>

        {/* =====================================================
            NAVIGATION
        ====================================================== */}

        <nav className="site-navigation hidden items-center gap-2 rounded-full border border-white/10 bg-[#101316]/75 p-1.5 text-sm shadow-[0_0_30px_rgba(0,0,0,0.2)] backdrop-blur-xl md:flex">
          {navItems.map((item) => {
            const active = isActiveLink(item.href);

            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-5 py-2.5 font-medium transition-all duration-300 ${
                  active
                    ? "bg-white text-[#07090b]"
                    : "text-[#d9d9d9] hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* =====================================================
            ACTIONS
        ====================================================== */}

        <div className="flex items-center gap-3">
          {/* Theme Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
            aria-pressed={lightMode}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111417]/80 text-lg text-white backdrop-blur-xl transition hover:border-white/40"
          >
            {lightMode ? "☀" : "☾"}
          </button>

          {/* =================================================
              CONTACTS
          ================================================= */}

          <div ref={contactsRef} className="relative">
            {/* Contacts Button */}

            <button
              type="button"
              onClick={() => setContactsOpen((prev) => !prev)}
              aria-expanded={contactsOpen}
              aria-haspopup="true"
              className={`rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-xl transition-all duration-300 ${
                contactsOpen
                  ? "border-white bg-white text-[#07090b]"
                  : "border-white/20 bg-[#111417]/80 text-white hover:border-white hover:bg-white hover:text-[#07090b]"
              }`}
            >
              Contacts
            </button>

            {/* =================================================
                CONTACT POPOVER
            ================================================= */}

            <div
              className={`absolute right-0 top-[calc(100%+0.75rem)] w-72.5 origin-top-right transition-all duration-300 ${
                contactsOpen
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-95 opacity-0"
              }`}
            >
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d1115]/95 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
                {/* Ambient glow */}

                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#39eaff]/10 blur-[60px]" />

                <div className="pointer-events-none absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-[#a76bff]/10 blur-[60px]" />

                {/* Header */}

                <div className="relative px-3 pb-3 pt-2">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-[#555c63]">
                    Get in touch
                  </p>

                  <h3 className="mt-1 text-sm font-medium tracking-[-0.02em] text-white">
                    Let&apos;s connect.
                  </h3>
                </div>

                {/* =================================================
                    SOCIAL LINKS
                ================================================= */}

                <div className="relative space-y-1.5">
                  {CONTACTS.map((contact) => {
                    const Icon = contact.icon;

                    return (
                      <a
                        key={contact.name}
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-all duration-300 hover:border-white/10 hover:bg-white/5"
                      >
                        {/* Icon */}

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/3 transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/8">
                          <Icon className="h-4.5 w-4.5 text-[#aeb5bb] transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                        </div>

                        {/* Text */}

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#f2f4f6]">
                            {contact.name}
                          </p>

                          <p className="mt-0.5 text-[9px] text-[#666d74]">
                            {contact.description}
                          </p>
                        </div>

                        {/* Arrow */}

                        <span className="text-xs text-[#555c63] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-white">
                          ↗
                        </span>
                      </a>
                    );
                  })}

                  {/* =================================================
                      EMAIL
                  ================================================= */}

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-all duration-300 hover:border-white/10 hover:bg-white/5"
                  >
                    {/* Icon */}

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/3 transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/8">
                      <SiGmail className="h-4.5 w-4.5 text-[#aeb5bb] transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                    </div>

                    {/* Text */}

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#f2f4f6]">
                        Email
                      </p>

                      <p className="mt-0.5 truncate text-[9px] text-[#666d74]">
                        {EMAIL}
                      </p>
                    </div>

                    {/* Copy status */}

                    <span
                      className={`text-[9px] uppercase tracking-[0.15em] transition-all duration-300 ${
                        copied
                          ? "text-[#7fe7a5]"
                          : "text-[#555c63] group-hover:text-white"
                      }`}
                    >
                      {copied ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>

                {/* Bottom line */}

                <div className="relative mt-2 border-t border-white/6 px-3 pt-3">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-[#444a50]">
                    Available for opportunities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
