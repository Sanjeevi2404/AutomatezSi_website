"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";


const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "border border-[#8B5CF6]/30 bg-[#0F0B1E]/85 shadow-[0_14px_45px_rgba(0,0,0,0.8),0_0_24px_rgba(139,92,246,0.12)] backdrop-blur-xl"
            : "border border-[#8B5CF6]/15 bg-[#120D24]/55 backdrop-blur-md"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center transition-opacity hover:opacity-90 focus:outline-none"
        >
          <Image
            src="/images/logo.png"
            alt="AutomatezSI — Super Intelligence at Work"
            width={1889}
            height={449}
            priority
            unoptimized
            className="h-10 w-auto object-contain sm:h-12 lg:h-[54px]"
          />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors group ${
                    active ? "text-white" : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span
                    className={`absolute inset-0 rounded-full transition-colors ${
                      active
                        ? "bg-[#8B5CF6]/20"
                        : "bg-[#8B5CF6]/0 group-hover:bg-[#8B5CF6]/12"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Action Button */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href="https://crm.automatez.si/login"
            target="_blank"
            rel="noopener noreferrer"
            className="sheen-sweep inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#9333EA] px-5 py-2 text-xs font-semibold text-[#FFFFFF] shadow-[0_0_20px_rgba(139,92,246,0.38)] hover:shadow-[0_0_30px_rgba(139,92,246,0.65)] transition-all"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#8B5CF6]/30 bg-[#181330]/80 p-2 text-[#F3E8FF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="glass-card mx-auto mt-3 max-w-7xl rounded-3xl p-5 lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#8B5CF6]/20 text-[#C084FC]"
                          : "text-[#E2E8F0] hover:bg-[#8B5CF6]/15 hover:text-[#C084FC]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-[#8B5CF6]/15 pt-4">
              <a
                href="https://crm.automatez.si/login"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#9333EA] py-2.5 text-sm font-semibold text-[#FFFFFF]"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
