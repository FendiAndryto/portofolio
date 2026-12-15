"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SpatialCard } from "@/components/shared/SpatialCard";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="Contact"
        title="Get in Touch"
        subtitle="Open to software engineering opportunities, freelance product work, and technical collaboration."
      >
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Email CTA */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#090e18]/80 p-5 backdrop-blur-md sm:p-8 lg:col-span-7">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Have a project or role in mind?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                Whether you&apos;re looking for a full-stack or mobile developer to ship web and
                React Native apps, or need help taking an internal tool into production, feel free
                to send me an email.
              </p>
              <p className="mt-3 font-mono text-xs text-slate-400">
                {PROFILE.email}
              </p>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 border-t border-white/10 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 sm:pt-6">
              <motion.a
                href={`mailto:${PROFILE.email}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#d4af37] p-[1px] font-semibold shadow-[0_0_20px_rgba(212,175,55,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <span className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#070b14] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-transparent hover:text-black sm:px-6">
                  Send Email
                </span>
              </motion.a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-xs text-slate-200 backdrop-blur-md transition-all hover:border-[#d4af37]/40 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:px-5 sm:text-sm"
              >
                <span>{copied ? "✓ Email Copied" : "Copy Email"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Links */}
          <div className="flex min-w-0 flex-col justify-between gap-3.5 sm:gap-4 lg:col-span-5">
            {SOCIAL_LINKS.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090e18]/80 p-4 backdrop-blur-md transition-colors hover:border-[#d4af37]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:p-5"
              >
                <div className="min-w-0">
                  <h4 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#fef08a] sm:text-lg">
                    {item.name}
                  </h4>
                  <p className="truncate font-mono text-xs text-slate-400">
                    {item.handle}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-mono text-sm text-slate-300 transition-colors group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/20 group-hover:text-[#fef08a]">
                  {item.icon}
                </span>
              </motion.a>
            ))}

            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-center">
              <p className="font-mono text-xs text-slate-400">
                {PROFILE.location} · Open to Remote &amp; On-Site
              </p>
            </div>
          </div>
        </div>
      </SpatialCard>
    </section>
  );
}
