
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    FiArrowUpRight,
    FiChevronLeft,
    FiChevronRight,
    FiExternalLink,
    FiEye,
    FiGithub,
    FiLayers,
    FiX,
} from "react-icons/fi";

interface Project {
    number: string;
    title: string;
    category: string;
    description: string;
    stack: string[];
    live: string;
    github: string;
    visual: string;
    featured: boolean;
    images: string[];
}

const projects: Project[] = [
    {
        number: "01",
        title: "AI Invoice SaaS",
        category: "AI Integration",
        description:
            "Worked on debugging and integration of an AI-powered invoicing application, including prompt-based invoice generation, API integration, invoice creation, and data persistence workflows.",
        stack: ["Next.js", "React", "Node.js", "MongoDB", "Gemini API"],
        live: "",
        github: "",
        visual: "invoice",
        featured: true,
        images: [
            "/images/projects/ai-invoice/1.webp",
            "/images/projects/ai-invoice/2.webp",
            "/images/projects/ai-invoice/3.webp",
            "/images/projects/ai-invoice/4.webp",
        ],
    },
    {
        number: "02",
        title: "Power Sixers",
        category: "Corporate Website",
        description:
            "A bilingual corporate website for a Qatar-based trading and contracting company, featuring English and Arabic experiences with RTL support and SEO-focused architecture.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        live: "https://powersixers.com",
        github: "",
        visual: "power",
        featured: false,
        images: [
            "/images/projects/power-sixers/1.webp",
            "/images/projects/power-sixers/2.webp",
            "/images/projects/power-sixers/3.webp",
            "/images/projects/power-sixers/4.webp",
        ],
    },
    {
        number: "03",
        title: "Shop Management System",
        category: "Business Application",
        description:
            "An inventory and POS management application focused on simplifying everyday shop operations and business workflows.",
        stack: ["React", "Node.js", "Express.js", "MySQL"],
        live: "https://shop-manager-client.netlify.app/",
        github: "",
        visual: "management",
        featured: false,
        images: [
            "/images/projects/shop-management/1.webp",
            "/images/projects/shop-management/2.webp",
            "/images/projects/shop-management/3.webp",
            "/images/projects/shop-management/4.webp",
        ],
    },
    {
        number: "04",
        title: "Meghbari",
        category: "Real Estate Website",
        description:
            "A real estate-focused digital experience designed to present property information and create an engaging browsing experience.",
        stack: ["React", "JavaScript", "Tailwind CSS"],
        live: "https://megh-bari-asset.netlify.app/",
        github: "",
        visual: "meghbari",
        featured: false,
        images: [
            "/images/projects/meghbari/1.webp",
            "/images/projects/meghbari/2.webp",
            "/images/projects/meghbari/3.webp",
            "/images/projects/meghbari/4.webp",
        ],
    },
    {
        number: "05",
        title: "Shop Arena",
        category: "E-commerce",
        description:
            "An e-commerce web experience designed to showcase products and provide a smooth online shopping interface.",
        stack: ["React", "JavaScript", "Tailwind CSS"],
        live: "https://shop-arena.netlify.app/",
        github: "",
        visual: "shop",
        featured: false,
        images: [
            "/images/projects/shop-arena/1.webp",
            "/images/projects/shop-arena/2.webp",
            "/images/projects/shop-arena/3.webp",
            "/images/projects/shop-arena/4.webp",
        ],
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
    project,
    imageSrc,
}: {
    project: Project;
    imageSrc?: string;
}) {
    const [imageFailed, setImageFailed] = useState(false);

    if (imageSrc && !imageFailed) {
        return (
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-950">
                <Image
                    src={imageSrc}
                    alt={`${project.title} preview`}
                    fill
                    onError={() => setImageFailed(true)}
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
        );
    }

    return (
        <div
            className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${visualStyles[project.visual]}`}
        >
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:30px_30px]" />

            <div className="relative text-center text-white transition-transform duration-500 group-hover:scale-105">
                <FiLayers className="mx-auto mb-4 text-5xl opacity-80" />

                <p className="text-xs font-semibold uppercase tracking-[0.35em] opacity-70">
                    Project {project.number}
                </p>

                <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {project.title.toUpperCase()}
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

    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null);

    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const openModal = (project: Project) => {
        setSelectedProject(project);
        setActiveImageIndex(0);
    };

    const closeModal = () => {
        setSelectedProject(null);
        setActiveImageIndex(0);
    };

    const handleNext = () => {
        if (!selectedProject || selectedProject.images.length === 0) return;

        setActiveImageIndex((prev) =>
            prev === selectedProject.images.length - 1 ? 0 : prev + 1
        );
    };

    const handlePrev = () => {
        if (!selectedProject || selectedProject.images.length === 0) return;

        setActiveImageIndex((prev) =>
            prev === 0 ? selectedProject.images.length - 1 : prev - 1
        );
    };

    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />

            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 25,
                    }}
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
                            <span className="hero-gradient-text">
                                {" "}ideas to life.
                            </span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            A selection of web applications and digital
                            experiences I&apos;ve worked on across different
                            domains.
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
                            {/* Project visual */}
                            <div
                                onClick={() => openModal(project)}
                                className="relative cursor-pointer"
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        openModal(project);
                                    }
                                }}
                                aria-label={`View ${project.title} images`}
                            >
                                <ProjectVisual
                                    project={project}
                                    imageSrc={project.images[0]}
                                />

                                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                    {project.category}
                                </span>

                                {project.images.length > 1 && (
                                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                        {project.images.length} Photos
                                    </span>
                                )}

                                {project.live && (
                                    <Link
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        aria-label={`Open ${project.title} live website`}
                                        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-transform duration-300 hover:scale-110"
                                    >
                                        <FiExternalLink size={19} />
                                    </Link>
                                )}
                            </div>

                            {/* Project information */}
                            <div className="px-2 pb-2 pt-7">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="mb-2 text-xs font-semibold tracking-widest text-accent">
                                            {project.number} / 05
                                        </p>

                                        <h3
                                            onClick={() => openModal(project)}
                                            className="cursor-pointer text-2xl font-bold tracking-tight transition-colors hover:text-accent"
                                        >
                                            {project.title}
                                        </h3>
                                    </div>

                                    <button
                                        onClick={() => openModal(project)}
                                        aria-label={`View ${project.title} details`}
                                        className="mt-1 shrink-0 rounded-full p-1 text-xl text-muted transition-all duration-300 hover:bg-background group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                                    >
                                        <FiArrowUpRight />
                                    </button>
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

                                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                                    <div className="flex flex-wrap items-center gap-5">
                                        <button
                                            onClick={() => openModal(project)}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                                        >
                                            <FiEye size={16} />
                                            View Details
                                        </button>

                                        {project.live ? (
                                            <Link
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                                            >
                                                Live Preview
                                                <FiArrowUpRight />
                                            </Link>
                                        ) : (
                                            <span className="text-xs text-muted">
                                                Private / Client Work
                                            </span>
                                        )}
                                    </div>

                                    {project.github && (
                                        <Link
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
                                        >
                                            <FiGithub />
                                            Source Code
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <p className="mt-10 text-center text-xs leading-6 text-muted">
                    Some projects are private or client-owned. Public source
                    code is shared only where available and permitted.
                </p>
            </div>

            {/* Project Gallery Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
                    >
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-surface p-5 shadow-2xl sm:p-8"
                        >
                            {/* Close button */}
                            <button
                                onClick={closeModal}
                                aria-label="Close modal"
                                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:text-accent"
                            >
                                <FiX size={20} />
                            </button>

                            {/* Modal header */}
                            <div className="mb-6 pr-12">
                                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                                    {selectedProject.category} •{" "}
                                    {selectedProject.number} / 05
                                </span>

                                <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                                    {selectedProject.title}
                                </h3>
                            </div>

                            {/* Image slider */}
                            <div className="relative">
                                <ProjectVisual
                                    key={`${selectedProject.title}-${activeImageIndex}`}
                                    project={selectedProject}
                                    imageSrc={
                                        selectedProject.images[activeImageIndex]
                                    }
                                />

                                {selectedProject.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={handlePrev}
                                            aria-label="Previous image"
                                            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:bg-black/80"
                                        >
                                            <FiChevronLeft size={22} />
                                        </button>

                                        <button
                                            onClick={handleNext}
                                            aria-label="Next image"
                                            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:bg-black/80"
                                        >
                                            <FiChevronRight size={22} />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {selectedProject.images.length > 1 && (
                                <div className="mt-4 grid grid-cols-4 gap-3">
                                    {selectedProject.images.map((img, idx) => (
                                        <button
                                            key={img}
                                            onClick={() =>
                                                setActiveImageIndex(idx)
                                            }
                                            className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 bg-slate-950 transition ${activeImageIndex === idx
                                                    ? "border-accent opacity-100"
                                                    : "border-transparent opacity-60 hover:opacity-100"
                                                }`}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${selectedProject.title} screenshot ${idx + 1}`}
                                                fill
                                                className="object-contain"
                                                sizes="(max-width: 768px) 25vw, 180px"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Details */}
                            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
                                {selectedProject.description}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {selectedProject.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Modal actions */}
                            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                                {selectedProject.live && (
                                    <Link
                                        href={selectedProject.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                    >
                                        Live Preview
                                        <FiExternalLink size={16} />
                                    </Link>
                                )}

                                {selectedProject.github && (
                                    <Link
                                        href={selectedProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                                    >
                                        <FiGithub size={16} />
                                        Source Code
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
