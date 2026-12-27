
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    FiCode,
    FiLayers,
    FiDatabase,
    FiBriefcase,
    FiTarget,
    FiZap,
    FiArrowUpRight,
} from "react-icons/fi";

const expertise = [
    {
        icon: FiCode,
        title: "Frontend Development",
        description:
            "Building responsive, accessible and engaging interfaces with React, Next.js and modern UI technologies.",
        technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
        icon: FiLayers,
        title: "Backend Development",
        description:
            "Developing REST APIs, business logic and reliable server-side applications.",
        technologies: ["Node.js", "Express.js", "REST APIs"],
    },
    {
        icon: FiDatabase,
        title: "Database & Integration",
        description:
            "Working with relational databases, data queries and application integrations.",
        technologies: ["Oracle Database", "SQL", "API Integration"],
    },
];

const highlights = [
    {
        icon: FiBriefcase,
        title: "Business Applications",
        description: "Enterprise solutions and workflow-driven applications.",
    },
    {
        icon: FiTarget,
        title: "Problem Solving",
        description: "Turning complex requirements into practical solutions.",
    },
    {
        icon: FiZap,
        title: "Continuous Growth",
        description: "Exploring better tools, practices and technologies.",
    },
];

export default function About() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/5 blur-[100px]" />

            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        Get to know me
                    </p>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            More than just
                            <span className="hero-gradient-text"> writing code.</span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            A developer focused on building meaningful digital products
                            through thoughtful engineering and continuous improvement.
                        </p>
                    </div>
                </motion.div>

                {/* Introduction */}
                <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="rounded-3xl border border-border bg-surface p-7 sm:p-10"
                    >
                        <span className="mb-6 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold tracking-wide text-accent">
                            ABOUT ME
                        </span>

                        <h3 className="mb-5 text-2xl font-bold sm:text-3xl">
                            Hi, I&apos;m Saifur Rahman.
                        </h3>

                        <div className="space-y-5 text-sm leading-8 text-muted sm:text-base">
                            <p>
                                I&apos;m a Full Stack Developer passionate about creating
                                modern web applications that solve real-world problems.
                                My work primarily focuses on React.js, Next.js and
                                Node.js.
                            </p>

                            <p>
                                Currently, I work in the IT Department of Zenith Islami
                                Life Insurance PLC, contributing to enterprise business
                                applications and digital workflows. I work with frontend
                                technologies, backend APIs and Oracle Database.
                            </p>

                            <p>
                                My development journey also includes building corporate
                                websites, e-commerce experiences and business management
                                applications. I enjoy understanding complex requirements
                                and turning them into clean, maintainable solutions.
                            </p>
                        </div>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <span className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted">
                                Clean Architecture
                            </span>
                            <span className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted">
                                Responsive UI
                            </span>
                            <span className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted">
                                Scalable Solutions
                            </span>
                        </div>
                    </motion.div>

                    {/* Highlights */}
                    <div className="grid gap-4">
                        {highlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    variants={reveal}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.12,
                                    }}
                                    className="group flex items-start gap-5 rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-blue-950/5 sm:p-8"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                                        <Icon size={22} />
                                    </div>

                                    <div>
                                        <h3 className="mb-2 text-lg font-bold">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm leading-7 text-muted">
                                            {item.description}
                                        </p>
                                    </div>

                                    <FiArrowUpRight className="ml-auto shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Technical expertise */}
                <motion.div
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7 }}
                    className="mt-20"
                >
                    <div className="mb-9">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                            What I work with
                        </p>
                        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Technical Expertise
                        </h3>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {expertise.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 25,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.12,
                                    }}
                                    className="group rounded-3xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-blue-950/5"
                                >
                                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                                        <Icon size={25} />
                                    </div>

                                    <h4 className="mb-3 text-xl font-bold">
                                        {item.title}
                                    </h4>

                                    <p className="mb-7 min-h-20 text-sm leading-7 text-muted">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {item.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
