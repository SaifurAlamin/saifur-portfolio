
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    FiBriefcase,
    FiCode,
    FiServer,
    FiArrowUpRight,
} from "react-icons/fi";

const experiences = [
    {
        company: "Zenith Islami Life Insurance PLC",
        role: "Full Stack Developer | IT Department",
        period: "February 2024 – Present",
        type: "Current Position",
        icon: FiCode,
        description:
            "Contributing to enterprise business applications and digital workflow solutions in the insurance domain, working across frontend development, backend APIs and database integration.",
        responsibilities: [
            "Developing web interfaces using React.js and Tailwind CSS.",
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
        period: "Previous Experience",
        type: "Software Development",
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
        period: "January 2019 – December 2021",
        type: "Networking & Infrastructure",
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
            className="relative overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]" />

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
                        My career journey
                    </p>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Experience that
                            <span className="hero-gradient-text"> builds value.</span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            From network operations to full stack development,
                            each experience has helped shape my technical journey.
                        </p>
                    </div>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute bottom-8 left-[19px] top-8 w-px bg-border md:left-[27px]" />

                    <div className="space-y-10">
                        {experiences.map((experience, index) => {
                            const Icon = experience.icon;

                            return (
                                <motion.article
                                    key={experience.company}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 35,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.65,
                                        delay: index * 0.12,
                                    }}
                                    className="relative grid gap-6 pl-14 md:grid-cols-[220px_1fr] md:gap-10 md:pl-20"
                                >
                                    {/* Timeline icon */}
                                    <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-background text-accent shadow-lg shadow-blue-500/10 md:left-[7px] md:h-10 md:w-10">
                                        <Icon size={18} />
                                    </div>

                                    {/* Period */}
                                    <div className="pt-7">
                                        <p className="text-sm font-semibold text-accent">
                                            {experience.period}
                                        </p>

                                        <span className="mt-3 inline-flex rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted">
                                            {experience.type}
                                        </span>
                                    </div>

                                    {/* Experience card */}
                                    <div className="group rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-blue-950/5 sm:p-8">
                                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                            <div>
                                                <h3 className="text-xl font-bold sm:text-2xl">
                                                    {experience.role}
                                                </h3>

                                                <p className="mt-2 text-sm font-medium text-accent">
                                                    {experience.company}
                                                </p>
                                            </div>

                                            <FiArrowUpRight className="hidden shrink-0 text-xl text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent sm:block" />
                                        </div>

                                        <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
                                            {experience.description}
                                        </p>

                                        <div className="my-7 h-px bg-border" />

                                        <h4 className="mb-4 text-sm font-bold">
                                            Key Responsibilities
                                        </h4>

                                        <ul className="space-y-3">
                                            {experience.responsibilities.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex gap-3 text-sm leading-7 text-muted"
                                                >
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-8">
                                            <h4 className="mb-4 text-sm font-bold">
                                                Technologies & Skills
                                            </h4>

                                            <div className="flex flex-wrap gap-2">
                                                {experience.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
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
