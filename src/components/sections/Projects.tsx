"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { SpatialCard } from "@/components/shared/SpatialCard";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/data/portfolio";

export function Projects() {
  const [lightbox, setLightbox] = useState<{
    project: FeaturedProject;
    imageIdx: number;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                imageIdx: (prev.imageIdx + 1) % prev.project.images.length,
              }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                imageIdx:
                  (prev.imageIdx - 1 + prev.project.images.length) %
                  prev.project.images.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="Selected Work"
        title="Featured Projects"
        subtitle="Full-stack systems, AI media tooling, and SaaS applications designed, built, and shipped into real use."
      >
        <div className="space-y-8 sm:space-y-12">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
              onOpenLightbox={(imageIdx) => setLightbox({ project, imageIdx })}
            />
          ))}
        </div>
      </SpatialCard>

      {/* Fullscreen Lightbox Preview */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.project.title} screenshot preview`}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070b14] shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                    {lightbox.project.title} —{" "}
                    {lightbox.project.images[lightbox.imageIdx]?.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 font-mono text-sm text-slate-300 transition-colors hover:border-[#d4af37]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
                  aria-label="Close preview"
                >
                  ✕
                </button>
              </div>

              {/* Lightbox Image */}
              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#05070a] p-3 sm:p-5">
                {lightbox.project.images[lightbox.imageIdx] && (
                  <Image
                    src={lightbox.project.images[lightbox.imageIdx].src}
                    alt={`${lightbox.project.title} — ${lightbox.project.images[lightbox.imageIdx].label}`}
                    width={lightbox.project.images[lightbox.imageIdx].width}
                    height={lightbox.project.images[lightbox.imageIdx].height}
                    className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                    sizes="95vw"
                  />
                )}
              </div>

              {/* Lightbox Controls */}
              {lightbox.project.images.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
                  <div className="flex flex-wrap gap-2">
                    {lightbox.project.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() =>
                          setLightbox((prev) =>
                            prev ? { ...prev, imageIdx: idx } : null
                          )
                        }
                        className={`rounded-lg border px-3 py-1 font-mono text-xs transition-colors ${
                          lightbox.imageIdx === idx
                            ? "border-[#d4af37] bg-[#d4af37]/15 text-[#fef08a]"
                            : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                imageIdx:
                                  (prev.imageIdx - 1 + prev.project.images.length) %
                                  prev.project.images.length,
                              }
                            : null
                        )
                      }
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-[#d4af37]/50 hover:text-white"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                imageIdx:
                                  (prev.imageIdx + 1) % prev.project.images.length,
                              }
                            : null
                        )
                      }
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-[#d4af37]/50 hover:text-white"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectShowcaseCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: FeaturedProject;
  index: number;
  onOpenLightbox: (imageIdx: number) => void;
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const currentImage = project.images[activeImageIdx] ?? project.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.24) }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b14]/95 p-4 transition-colors duration-300 hover:border-[#d4af37]/45 sm:rounded-3xl sm:p-6 md:p-8"
    >
      {/* Card Top Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="font-mono text-xs font-bold text-[#d4af37] sm:text-sm">
            0{index + 1}
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-500" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300 sm:text-xs">
            {project.role}
          </span>
        </div>
        <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-[10px] font-medium text-[#fef08a] sm:text-xs">
          {project.statusLabel}
        </span>
      </div>

      <div className="mt-6 grid items-center gap-6 sm:mt-7 lg:grid-cols-12 lg:gap-9">
        {/* Left Column: Details, Highlights, Links & Tech */}
        <div className="min-w-0 lg:col-span-5">
          <h3 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {project.summary}
          </p>

          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#d4af37]/40 hover:text-[#fef08a]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f59e0b] px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-sm"
              >
                <span>Visit Live Site</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#d4af37]/50 hover:bg-white/10 hover:text-[#fef08a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:text-sm"
              >
                <span>GitHub Repo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {!project.repoUrl && (
              <span className="inline-flex min-h-[40px] items-center rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] text-slate-400">
                Source code private
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Clean Device/Browser Mockup Stage (Zero Cropping) + Tabs */}
        <div className="flex w-full min-w-0 flex-col gap-3.5 lg:col-span-7">
          {/* Padded Showcase Stage */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#121a2d]/90 via-[#0a0f1c] to-[#060910] p-3 sm:p-5">
            {/* Subtle Gold Ambient Glow Behind Mockup (pure radial-gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-1/4 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-14 left-1/4 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_70%)]"
            />

            {/* Browser / Desktop App Window Frame */}
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#05070a] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
              {/* Window Chrome Top Bar */}
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-white/10 bg-[#0d1320] px-3 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                </div>

                {/* Address Bar Pill or Desktop Window Title */}
                <div className="flex min-w-0 justify-center">
                  {project.mockupKind === "browser" ? (
                    <div className="flex max-w-full items-center gap-1.5 truncate rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-slate-300 sm:px-3 sm:text-[11px]">
                      <span className="text-emerald-400" aria-hidden="true">
                        ●
                      </span>
                      <span className="truncate">{project.windowTitle}</span>
                    </div>
                  ) : (
                    <span className="truncate font-mono text-[10px] text-slate-300 sm:text-[11px]">
                      {project.windowTitle}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeImageIdx)}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-[#d4af37]/50 hover:text-[#fef08a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
                  aria-label={`Zoom ${project.title} screenshot`}
                >
                  Zoom ⤢
                </button>
              </div>

              {/* Full Uncropped Screenshot Viewport */}
              <button
                type="button"
                onClick={() => onOpenLightbox(activeImageIdx)}
                className="group/img relative block w-full cursor-zoom-in overflow-hidden bg-[#05070a] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
                aria-label={`Open full preview of ${project.title} — ${currentImage.label}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="w-full"
                  >
                    <Image
                      src={currentImage.src}
                      alt={`${project.title} — ${currentImage.label}`}
                      width={currentImage.width}
                      height={currentImage.height}
                      className="block h-auto w-full object-contain"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      priority={index === 0 && activeImageIdx === 0}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle hover zoom cue */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 rounded-lg border border-white/15 bg-black/85 px-2.5 py-1 font-mono text-[10px] text-slate-200 opacity-0 transition-opacity group-hover/img:opacity-100"
                >
                  Click to expand ⤢
                </span>
              </button>
            </div>
          </div>

          {/* Screen Selector Tabs */}
          {project.images.length > 1 && (
            <div
              className="flex flex-wrap items-center justify-between gap-2"
              role="tablist"
              aria-label={`${project.title} screenshots`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={activeImageIdx === idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:px-3.5 sm:text-xs ${
                      activeImageIdx === idx
                        ? "border-[#d4af37] bg-[#d4af37]/15 text-[#fef08a]"
                        : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        activeImageIdx === idx ? "bg-[#d4af37]" : "bg-slate-500"
                      }`}
                    />
                    <span>{img.label}</span>
                  </button>
                ))}
              </div>
              <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                Click mockup to zoom
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
