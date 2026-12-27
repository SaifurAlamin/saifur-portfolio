
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    FiCode,
    FiServer,
    FiArrowUpRight,
    FiCheckCircle,
    FiCalendar,
    FiBriefcase,
} from "react-icons/fi";

const experiences = [
    {
        company: "Zenith Islami Life Insurance PLC",
        role: "Full Stack Developer",
        department: "IT Department",
        period: "February 2024 – Present",
        type: "Current Position",
        icon: FiCode,
        description:
            "Contributing to enterprise business applications and digital workflow solutions in the insurance domain, working across frontend development, backend APIs and database integration.",
        responsibilities: [
            "Developing modern web interfaces using React.js and Tailwind CSS.",
            "Building and integrating REST APIs with Node.js and Express.js.",
            "Working with Oracle Database queries and data-driven workflows.",
            "Contributing to the modernization of legacy business applications.",
        ],
        technologies: [
            "React.js",
            "Node.js",
            "Express.js",
            "Redux Toolkit",
            "Oracle Database",
            "Tailwind CSS",
        ],
    },
    {
        company: "Comtech Solutions & Software Ltd",
        role: "Front-end Developer",
        department: "Software Development",
        period: "Previous Experience",
        type: "Previous Position",
        icon: FiCode,
        description:
            "Worked on frontend development for web applications, focusing on responsive interfaces, reusable components and API-connected user experiences.",
        responsibilities: [
            "Developing user interfaces with React.js.",
            "Managing application state with Redux Toolkit.",
            "Creating responsive layouts with Tailwind CSS.",
            "Working with backend APIs and MySQL-based applications.",
        ],
        technologies: [
            "React.js",
            "Redux Toolkit",
            "Tailwind CSS",
            "Node.js",
            "MySQL",
        ],
    },
    {
        company: "iDEA TEC Ltd",
        role: "NOC Engineer",
        department: "Network Operations",
        period: "January 2019 – December 2021",
        type: "Previous Position",
        icon: FiServer,
        description:
            "Worked in network operations, developing practical experience in network monitoring, troubleshooting and infrastructure support.",
        responsibilities: [
            "Monitoring network performance and connectivity.",
            "Troubleshooting network and infrastructure issues.",
            "Working with MikroTik networking technologies.",
            "Building foundational knowledge of network administration.",
        ],
        technologies: [
            "MikroTik",
            "CCNA",
            "Networking",
            "Troubleshooting",
        ],
    },
];

export default function Experience() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="experience"
            className="relative isolate overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            {/* Ambient background */}
            <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-accent/[0.06] blur-[120px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-500/[0.04] blur-[100px]" />

            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-20"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-4 py-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                            Professional Journey
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Experience that
                            <span className="hero-gradient-text"> builds value.</span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            From network operations to full stack development, every
                            experience has shaped the way I approach technology and
                            problem-solving.
                        </p>
                    </div>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-accent/70 via-border to-transparent md:left-[27px]" />

                    <div className="space-y-12">
                        {experiences.map((experience, index) => {
                            const Icon = experience.icon;
                            const isCurrent = index === 0;

                            return (
                                <motion.article
                                    key={experience.company}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 30,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.65,
                                        delay: shouldReduceMotion ? 0 : index * 0.12,
                                    }}
                                    className="relative grid gap-5 pl-14 md:grid-cols-[220px_1fr] md:gap-10 md:pl-20"
                                >
                                    {/* Timeline node */}
                                    <div
                                        className={`absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border bg-background shadow-lg transition-all duration-300 md:left-[7px] md:h-10 md:w-10 ${isCurrent
                                            ? "border-accent/50 text-accent shadow-accent/10"
                                            : "border-border text-muted"
                                            }`}
                                    >
                                        <Icon size={18} />

                                        {isCurrent && (
                                            <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent" />
                                        )}
                                    </div>

                                    {/* Period */}
                                    <div className="pt-7 md:sticky md:top-28 md:self-start">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                                            <FiCalendar size={15} />
                                            {experience.period}
                                        </div>

                                        <div
                                            className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${isCurrent
                                                ? "border-accent/25 bg-accent/10 text-accent"
                                                : "border-border bg-surface text-muted"
                                                }`}
                                        >
                                            {isCurrent && (
                                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                                            )}
                                            {experience.type}
                                        </div>
                                    </div>

                                    {/* Experience card */}
                                    <div
                                        className={`group relative overflow-hidden rounded-3xl border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:p-9 ${isCurrent
                                            ? "border-accent/30 hover:border-accent/60 hover:shadow-accent/[0.07]"
                                            : "border-border hover:border-accent/40 hover:shadow-blue-950/5"
                                            }`}
                                    >
                                        {/* Top accent */}
                                        <div
                                            className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-blue-400 to-transparent ${isCurrent ? "opacity-100" : "opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                                }`}
                                        />

                                        {/* Company and role */}
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                                                    <FiBriefcase size={14} />
                                                    {experience.department}
                                                </div>

                                                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                                                    {experience.role}
                                                </h3>

                                                <p className="mt-2 text-sm font-semibold text-accent sm:text-base">
                                                    {experience.company}
                                                </p>
                                            </div>

                                            <FiArrowUpRight className="mt-1 hidden shrink-0 text-xl text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent sm:block" />
                                        </div>

                                        {/* Description */}
                                        <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
                                            {experience.description}
                                        </p>

                                        <div className="my-7 h-px bg-border" />

                                        {/* Responsibilities */}
                                        <h4 className="mb-5 text-sm font-bold">
                                            Key Responsibilities
                                        </h4>

                                        <ul className="grid gap-3 sm:grid-cols-2">
                                            {experience.responsibilities.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3 text-sm leading-7 text-muted"
                                                >
                                                    <FiCheckCircle className="mt-1.5 shrink-0 text-accent" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Technologies */}
                                        <div className="mt-8 border-t border-border pt-7">
                                            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                                                Technologies & Tools
                                            </h4>

                                            <div className="flex flex-wrap gap-2">
                                                {experience.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground/75 transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.07] hover:text-accent"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
