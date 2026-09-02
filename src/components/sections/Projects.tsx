"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionBackground } from "@/components/shared/SectionBackground";
import { SectionReveal } from "@/components/shared/SectionReveal";

const projects = [
  {
    title: "Face Recognition Attendance",
    architecture:
      "Python-based core utilizing OpenCV for image processing, Haar Cascades for face detection, and LBPH for recognition, served via a Flask API.",
    tech: ["Python", "OpenCV", "LBPH", "Flask", "Haar Cascade"],
    image: [
      "/projects/Screenshot (34).png",
      "/projects/Screenshot (35).png",
      "/projects/Screenshot (36).png",
    ],
    isMobile: false,
  },
  {
    title: "Digital Invitation SaaS",
    architecture:
      "Next.js frontend with SSR for SEO, backed by PostgreSQL for multi-tenant data isolation and a custom routing layer for domain mapping.",
    tech: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind"],
    image: [
      "/projects/Screenshot (41).png",
      "/projects/Screenshot (42).png",
      "/projects/Screenshot (40).png",
    ],
    isMobile: false,
  },
  {
    title: "Self Hosted Home Server",
    architecture:
      "Repurposed hardware running a containerized Docker environment, orchestrated by Ansible, with Cloudflare Tunnels handling secure, zero-trust internet exposure.",
    tech: ["Docker", "Ansible", "Cloudflare", "Prometheus"],
    image: "/projects/Screenshot (43).png",
    isMobile: false,
  },
  {
    title: "UMKM Mapping & Promotion Platform",
    architecture:
      "Cross-platform mobile application built with Flutter, integrating Google Maps API for geospatial mapping and a Firebase backend for real-time content management.",
    tech: ["Flutter", "Firebase", "Maps API", "Dart"],
    image: [
      "/projects/Login UMKM.jpeg",
      "/projects/Maps UMKM.jpeg",
      "/projects/Home UMKM.jpeg",
    ],
    isMobile: true,
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-background relative border-t border-white/5 overflow-hidden"
    >
      <SectionBackground />
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <SectionReveal>
          <SectionReveal.Item className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Featured Work
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Detailed case studies of systems I've architected and built.
            </p>
          </SectionReveal.Item>

          <SectionReveal.Item>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden shadow-subtle shadow-inset hover:border-white/10 transition-colors flex flex-col"
                >
                  {/* Project Mockup */}
                  <ProjectImage
                    image={project.image}
                    title={project.title}
                    isMobile={project.isMobile}
                  />

                  {/* Content — title + architecture only */}
                  <div className="p-8 flex flex-col flex-1 relative z-20">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">
                      {project.title}
                    </h3>

                    <div className="mb-6 flex-1">
                      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                        Architecture
                      </h4>
                      <p className="text-foreground/80 leading-relaxed text-sm">
                        {project.architecture}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                      {project.tech.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium px-2.5 py-1 rounded bg-white/5 border border-white/5 text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </SectionReveal.Item>
        </SectionReveal>
      </div>
    </section>
  );
}

/** Extracted project image display — handles both single image and multi-card fan layouts. */
function ProjectImage({
  image,
  title,
  isMobile,
}: {
  image: string | string[];
  title: string;
  isMobile: boolean;
}) {
  return (
    <div className="h-64 bg-black/50 border-b border-white/5 relative overflow-hidden flex items-center justify-center perspective-[1000px]">
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-20 pointer-events-none" />

      {Array.isArray(image) ? (
        <div className="relative w-full h-full flex items-center justify-center mt-12 transform-style-3d">
          {/* Left Card */}
          <div
            className={`absolute ${isMobile ? "w-[28%] aspect-[9/16] -translate-x-16" : "w-[60%] aspect-[16/9] -translate-x-12"} rounded-lg overflow-hidden border border-white/10 shadow-2xl translate-y-4 -rotate-6 opacity-60 group-hover:-translate-x-20 group-hover:-rotate-12 group-hover:opacity-80 transition-all duration-500 ease-out z-0`}
          >
            <Image
              src={image[0]}
              alt={`${title} Screenshot 1`}
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              className="object-cover"
            />
          </div>
          {/* Right Card */}
          <div
            className={`absolute ${isMobile ? "w-[28%] aspect-[9/16] translate-x-16" : "w-[60%] aspect-[16/9] translate-x-12"} rounded-lg overflow-hidden border border-white/10 shadow-2xl translate-y-4 rotate-6 opacity-60 group-hover:translate-x-20 group-hover:rotate-12 group-hover:opacity-80 transition-all duration-500 ease-out z-0`}
          >
            <Image
              src={image[1]}
              alt={`${title} Screenshot 2`}
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              className="object-cover"
            />
          </div>
          {/* Center Card */}
          <div
            className={`absolute ${isMobile ? "w-[34%] aspect-[9/16]" : "w-[65%] aspect-[16/9]"} rounded-lg overflow-hidden border border-white/20 shadow-[0_0_30px_rgba(34,211,238,0.15)] opacity-90 group-hover:-translate-y-4 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500 ease-out z-10`}
          >
            <Image
              src={image[2]}
              alt={`${title} Screenshot 3`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      ) : (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 z-0"
        />
      )}
    </div>
  );
}
