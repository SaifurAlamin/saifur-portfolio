
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
    FiArrowUpRight,
    FiExternalLink,
    FiGithub,
    FiLayers,
} from "react-icons/fi";

const projects = [
    {
        number: "01",
        title: "Power Sixers",
        category: "Corporate Website",
        description:
            "A bilingual corporate website for a Qatar-based trading and contracting company, featuring English and Arabic experiences with RTL support and SEO-focused architecture.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        live: "https://powersixers.com",
        github: "",
        visual: "power",
        featured: true,
    },
    {
        number: "02",
        title: "Meghbari",
        category: "Real Estate Website",
        description:
            "A real estate-focused digital experience designed to present property information and create an engaging browsing experience.",
        stack: ["React", "JavaScript", "Tailwind CSS"],
        live: "https://megh-bari-asset.netlify.app/",
        github: "",
        visual: "meghbari",
        featured: false,
    },
    {
        number: "03",
        title: "Shop Arena",
        category: "E-commerce",
        description:
            "An e-commerce web experience designed to showcase products and provide a smooth online shopping interface.",
        stack: ["React", "JavaScript", "Tailwind CSS"],
        live: "https://shop-arena.netlify.app/",
        github: "",
        visual: "shop",
        featured: false,
    },
    {
        number: "04",
        title: "Shop Management System",
        category: "Business Application",
        description:
            "An inventory and POS management application focused on simplifying everyday shop operations and business workflows.",
        stack: ["React", "Node.js", "Express.js", "MySQL"],
        live: "",
        github: "",
        visual: "management",
        featured: false,
    },
    {
        number: "05",
        title: "AI Invoice SaaS",
        category: "AI Integration",
        description:
            "Worked on debugging and integration of an AI-powered invoicing application, including prompt-based invoice generation and persistence workflows.",
        stack: ["Next.js", "React", "Node.js", "MongoDB", "Gemini API"],
        live: "",
        github: "",
        visual: "invoice",
        featured: false,
    },
];

const visualStyles: Record<string, string> = {
    power: "from-blue-950 via-blue-800 to-indigo-600",
    meghbari: "from-emerald-950 via-teal-800 to-green-600",
    shop: "from-orange-950 via-orange-800 to-amber-500",
    management: "from-slate-950 via-slate-800 to-slate-600",
    invoice: "from-violet-950 via-purple-800 to-indigo-500",
};

function ProjectVisual({
    visual,
    number,
}: {
    visual: string;
    number: string;
}) {
    return (
        <div
            className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${visualStyles[visual]}`}
        >
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:30px_30px]" />

            <div className="relative text-center text-white">
                <FiLayers className="mx-auto mb-4 text-5xl opacity-80" />
                <p className="text-xs font-semibold uppercase tracking-[0.35em] opacity-70">
                    Project {number}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {visual === "power"
                        ? "POWER SIXERS"
                        : visual === "meghbari"
                            ? "MEGHBARI"
                            : visual === "shop"
                                ? "SHOP ARENA"
                                : visual === "management"
                                    ? "SHOP MANAGEMENT"
                                    : "AI INVOICE"}
                </p>
            </div>

            <span className="absolute bottom-4 right-5 text-xs font-medium text-white/50">
                PROJECT SHOWCASE
            </span>
        </div>
    );
}

export default function Projects() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />

            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        Selected work
                    </p>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Projects that bring
                            <span className="hero-gradient-text"> ideas to life.</span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            A selection of web applications and digital experiences
                            I&apos;ve worked on across different domains.
                        </p>
                    </div>
                </motion.div>

                {/* Project cards */}
                <div className="grid gap-7 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.number}
                            initial={{
                                opacity: 0,
                                y: shouldReduceMotion ? 0 : 35,
                            }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                                duration: 0.65,
                                delay: index % 2 === 0 ? 0 : 0.12,
                            }}
                            className={`group rounded-3xl border border-border bg-surface p-4 transition-all duration-300 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-blue-950/5 sm:p-6 ${project.featured ? "md:col-span-2" : ""
                                }`}
                        >
                            <div className="relative">
                                <ProjectVisual
                                    visual={project.visual}
                                    number={project.number}
                                />

                                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                    {project.category}
                                </span>

                                {project.live && (
                                    <Link
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${project.title} live website`}
                                        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 hover:scale-110"
                                    >
                                        <FiExternalLink size={19} />
                                    </Link>
                                )}
                            </div>

                            <div className="px-2 pb-2 pt-7">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="mb-2 text-xs font-semibold tracking-widest text-accent">
                                            {project.number} / 05
                                        </p>
                                        <h3 className="text-2xl font-bold tracking-tight">
                                            {project.title}
                                        </h3>
                                    </div>

                                    <FiArrowUpRight className="mt-1 shrink-0 text-xl text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                                </div>

                                <p className="mt-4 max-w-2xl text-sm leading-8 text-muted">
                                    {project.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-7 flex items-center gap-5 border-t border-border pt-5">
                                    {project.live ? (
                                        <Link
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent"
                                        >
                                            Live Preview <FiArrowUpRight />
                                        </Link>
                                    ) : (
                                        <span className="text-xs text-muted">
                                            Private / Not publicly available
                                        </span>
                                    )}

                                    {project.github && (
                                        <Link
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                                        >
                                            <FiGithub /> Source Code
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <p className="mt-10 text-center text-xs leading-6 text-muted">
                    Some projects are private or client-owned. Public source code is
                    shared only where available and permitted.
                </p>
            </div>
        </section>
    );
}
