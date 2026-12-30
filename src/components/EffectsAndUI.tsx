"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { X } from "lucide-react";

/* ---------------------------------------------------------
   1. Cinematic Neon-Green Curtain Preloader
--------------------------------------------------------- */
export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 1050);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07040F]"
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        <span className="absolute h-28 w-28 rounded-full border border-[#8B5CF6]/40 animate-pulse-ring" />
        <span
          className="absolute h-20 w-20 rounded-full border border-[#C084FC]/30 animate-pulse-ring"
          style={{ animationDelay: "0.3s" }}
        />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/50 bg-gradient-to-br from-[#8B5CF6]/25 via-[#181330] to-[#07040F] p-2.5 shadow-[0_0_45px_rgba(139,92,246,0.45)]"
        >
          <Image
            src="/images/logo-icon.png"
            alt="AutomatezSI"
            width={512}
            height={512}
            priority
            unoptimized
            className="h-full w-full object-contain"
          />
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="mt-5 font-display text-xs uppercase tracking-[0.35em] text-[#8B5CF6]"
      >
        AutomatezSI
      </motion.p>
    </motion.div>
  );
}

/* ---------------------------------------------------------
   2. Top Glowing Green Scroll Progress Beam
--------------------------------------------------------- */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#EE6FFA] shadow-[0_0_16px_rgba(139,92,246,0.9)]"
    />
  );
}

/* ---------------------------------------------------------
   3. Living Emerald-Black Aurora + Mouse Spotlight
--------------------------------------------------------- */
export function AmbientEmeraldBackdrop() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle emerald dot matrix */}
      <div className="absolute inset-0 bg-fluted-glass opacity-95" />
      <div className="absolute inset-0 bg-violet-grid opacity-30" />

      {/* Drifting emerald aurora blobs */}
      <div className="absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/[0.11] blur-[130px] animate-aurora-drift" />
      <div className="absolute top-[28%] right-[-12%] h-[560px] w-[560px] rounded-full bg-[#9333EA]/[0.10] blur-[140px] animate-aurora-drift-rev" />
      <div className="absolute bottom-[-15%] left-[25%] h-[500px] w-[620px] rounded-full bg-[#4C1D95]/[0.20] blur-[140px] animate-aurora-drift" />

      {/* Mouse-tracking radial spotlight */}
      <div
        className="hidden md:block fixed inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(139, 92, 246, 0.085), transparent 60%)`,
        }}
      />
    </div>
  );
}

/* ---------------------------------------------------------
   4. Rising Bioluminescent Green Particle Field (Hero Canvas)
--------------------------------------------------------- */
export function HeroParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = Math.max(window.innerHeight, 780);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = window.innerWidth < 768 ? 28 : 65;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.7,
      vy: -(Math.random() * 0.45 + 0.15),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.55 + 0.18,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.y += p.vy;
          p.x += p.vx;
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${p.alpha})`;
        ctx.shadowColor = "rgba(139, 92, 246, 0.7)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Subtle connecting lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}

/* ---------------------------------------------------------
   5. Magnetic Interactive CTA Button (Border Beam + Sheen)
--------------------------------------------------------- */
interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "white" | "beam" | "ghost";
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
  rel,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === "primary"
      ? "sheen-sweep inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#7A39EB] to-[#9333EA] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_0_32px_rgba(139,92,246,0.42)] hover:shadow-[0_0_46px_rgba(139,92,246,0.68)] transition-all duration-300"
      : variant === "white"
      ? "sheen-sweep inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E0A1C] shadow-[0_8px_30px_rgba(255,255,255,0.18)] hover:bg-[#F3E8FF] hover:shadow-[0_10px_36px_rgba(233,213,255,0.34)] transition-all duration-300"
      : variant === "beam"
      ? "border-beam-btn sheen-sweep inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#F8F5FF] shadow-[0_0_24px_rgba(139,92,246,0.18)] hover:text-white transition-all duration-300"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-[#181330]/60 px-5 py-3 text-sm font-medium text-[#F3E8FF] hover:border-[#8B5CF6]/60 hover:bg-[#291E54]/80 transition-all duration-300";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="inline-block"
    >
      {href ? (
        <a href={href} target={target} rel={rel} className={`${baseStyles} ${className}`}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
        >
          {children}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   6. Smooth Scroll-Triggered Section Reveal Wrapper
--------------------------------------------------------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------
   7. Desktop Right-Side Floating Section Dots Navigation
--------------------------------------------------------- */
const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "platform", label: "Platform" },
  { id: "whatsapp-crm", label: "WhatsApp CRM" },
  { id: "workflow-automation", label: "Workflows" },
  { id: "ai-agents", label: "AI Agents" },
  { id: "journey", label: "Journey" },
  { id: "playground", label: "Playground" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export function SectionNavDots() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5"
    >
      {NAV_SECTIONS.map((sec) => {
        const isActive = active === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#8B5CF6]/15 text-[#C084FC] opacity-100"
                  : "bg-[#120D24]/80 text-[#94A3B8] opacity-0 group-hover:opacity-100"
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-3 w-3 bg-[#8B5CF6] shadow-[0_0_12px_rgba(139,92,246,0.95)]"
                  : "h-2 w-2 bg-[#8B5CF6]/30 group-hover:bg-[#8B5CF6]/70"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}

/* ---------------------------------------------------------
   8. Legal Information Modal (Privacy Policy / Terms)
--------------------------------------------------------- */
export function LegalModal({
  type,
  onClose,
}: {
  type: "privacy" | "terms" | null;
  onClose: () => void;
}) {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full border border-[#8B5CF6]/25 bg-[#181330] p-2 text-[#DDD6FE] hover:border-[#8B5CF6] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <h3
          id="legal-modal-title"
          className="font-display text-2xl font-bold text-white"
        >
          {type === "privacy" ? "Privacy Policy" : "Terms and Conditions"}
        </h3>
        <p className="mt-2 text-xs uppercase tracking-widest text-[#8B5CF6]">
          AutomatezSI CRM Marketing Website
        </p>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#CBD5E1]">
          {type === "privacy" ? (
            <>
              <p>
                AutomatezSI respects your privacy and handles business enquiry information with care.
                Interactive demonstrations shown on this marketing website use fictional sample
                data running locally in your browser and do not connect to live WhatsApp accounts.
              </p>
              <p>
                When you choose to submit a demonstration enquiry through a connected contact
                endpoint, your details (name, company, business email, phone number, and message)
                are used solely to respond to your request and arrange your product demonstration.
              </p>
              <p>
                For full production data governance and account privacy details, please refer to
                your AutomatezSI CRM service agreement.
              </p>
            </>
          ) : (
            <>
              <p>
                This website provides an informational overview and interactive front-end
                demonstrations of AutomatezSI CRM, covering WhatsApp CRM, Workflow Automation, and AI
                Agents.
              </p>
              <p>
                All conversations, contact profiles, and workflow simulations displayed in the
                interactive previews use illustrative fictional data to demonstrate platform
                concepts. Actual production workspace configuration is managed inside the
                authenticated AutomatezSI CRM application.
              </p>
              <p>
                Access to the live AutomatezSI CRM dashboard requires an authorised business account.
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
