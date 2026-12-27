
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
    FiServer,
    FiGitBranch,
    FiTool,
} from "react-icons/fi";
import {
    SiReact,
    SiNextdotjs,
    SiJavascript,
    SiTypescript,
    SiTailwindcss,
    SiRedux,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiDocker,
    SiGit,
    SiGithub,
    SiPostman,
} from "react-icons/si";

const highlights = [
    {
        icon: FiBriefcase,
        title: "Enterprise Development",
        description:
            "Building business applications and digital workflows for practical operational needs.",
    },
    {
        icon: FiTarget,
        title: "Engineering Mindset",
        description:
            "Breaking down complex requirements into maintainable and effective solutions.",
    },
    {
        icon: FiZap,
        title: "Continuous Improvement",
        description:
            "Learning modern technologies and refining development practices through hands-on work.",
    },
];

const expertise = [
    {
        number: "01",
        icon: FiCode,
        title: "Frontend Development",
        description:
            "Building modern, responsive and engaging interfaces with a focus on usability and performance.",
        technologies: [
            { name: "React.js", icon: SiReact },
            { name: "Next.js", icon: SiNextdotjs },
            { name: "JavaScript", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "Redux Toolkit", icon: SiRedux },
        ],
    },
    {
        number: "02",
        icon: FiServer,
        title: "Backend Development",
        description:
            "Developing REST APIs, server-side logic and reliable application architectures.",
        technologies: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express.js", icon: SiExpress },
            { name: "REST APIs", icon: FiGitBranch },
            { name: "API Integration", icon: FiLayers },
        ],
    },
    {
        number: "03",
        icon: FiDatabase,
        title: "Database & Integration",
        description:
            "Working with relational databases, queries and application data integration.",
        technologies: [
            { name: "Oracle Database", icon: FiDatabase },
            { name: "SQL", icon: FiDatabase },
            { name: "MongoDB", icon: SiMongodb },
            { name: "MySQL", icon: SiMysql },
        ],
    },
    {
        number: "04",
        icon: FiTool,
        title: "Tools & DevOps",
        description:
            "Managing development workflows, version control and containerized applications.",
        technologies: [
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGithub },
            { name: "Docker", icon: SiDocker },
            { name: "Postman", icon: SiPostman },
        ],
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
            className="relative isolate overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-blue-500/5 blur-[100px]" />
            <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-accent/[0.06] blur-[120px]" />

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
                        Professional Profile
                    </p>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Engineering
                            <span className="hero-gradient-text">
                                {" "}practical solutions.
                            </span>
                        </h2>

                        <p className="max-w-md text-base leading-8 text-muted">
                            My background combines frontend engineering, backend
                            development and enterprise application experience.
                        </p>
                    </div>
                </motion.div>

                {/* Professional background and highlights */}
                <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">

                    {/* Professional background */}
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="rounded-3xl border border-border bg-surface p-7 sm:p-10"
                    >
                        <span className="mb-6 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold tracking-wide text-accent">
                            PROFESSIONAL BACKGROUND
                        </span>

                        <h3 className="mb-5 text-2xl font-bold sm:text-3xl">
                            A little about my journey.
                        </h3>

                        <div className="space-y-5 text-sm leading-8 text-muted sm:text-base">
                            <p>
                                My experience spans frontend development, backend
                                API development and database-driven business
                                applications. I enjoy working across the application
                                stack and understanding how different components
                                work together.
                            </p>

                            <p>
                                At Zenith Islami Life Insurance PLC, I work in the
                                IT Department, contributing to enterprise applications
                                and digital workflow modernization. My responsibilities
                                involve React.js interfaces, Node.js and Express.js
                                APIs, Redux Toolkit and Oracle Database integration.
                            </p>

                            <p>
                                Previously, I worked on frontend development and
                                networking operations. These experiences have helped
                                me develop a practical approach to problem-solving,
                                application development and technical collaboration.
                            </p>
                        </div>

                        <div className="mt-9 flex flex-wrap gap-3">
                            {[
                                "Clean Code",
                                "Responsive Interfaces",
                                "Business Solutions",
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Professional highlights */}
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
                                        delay: shouldReduceMotion ? 0 : index * 0.12,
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

                {/* Technical Expertise */}
                <div className="mt-24">

                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
                    >
                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                                Technologies & Tools
                            </p>

                            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                                Technical Expertise
                                <span className="text-accent">.</span>
                            </h3>
                        </div>

                        <p className="max-w-sm text-sm leading-7 text-muted">
                            A selection of technologies and tools used across
                            my development projects and professional work.
                        </p>
                    </motion.div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {expertise.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    key={item.number}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 25,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.55,
                                        delay: shouldReduceMotion ? 0 : index * 0.1,
                                    }}
                                    className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/[0.07] sm:p-8"
                                >
                                    <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent via-blue-400 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/15 bg-accent/[0.08] text-accent transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                                                <Icon size={22} />
                                            </div>

                                            <h4 className="text-lg font-bold sm:text-xl">
                                                {item.title}
                                            </h4>
                                        </div>

                                        <span className="font-mono text-sm text-muted/50 group-hover:text-accent">
                                            /{item.number}
                                        </span>
                                    </div>

                                    <p className="mt-5 text-sm leading-7 text-muted">
                                        {item.description}
                                    </p>

                                    <div className="mt-7 flex flex-wrap gap-2.5">
                                        {item.technologies.map((tech, techIndex) => {
                                            const TechIcon = tech.icon;

                                            return (
                                                <motion.div
                                                    key={tech.name}
                                                    initial={{
                                                        opacity: 0,
                                                        y: shouldReduceMotion ? 0 : 8,
                                                    }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        duration: 0.3,
                                                        delay: shouldReduceMotion
                                                            ? 0
                                                            : index * 0.06 + techIndex * 0.04,
                                                    }}
                                                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/70 px-3 py-2.5 text-xs font-medium text-foreground/80 transition-all duration-300 hover:border-accent/40 hover:bg-accent/[0.07] hover:text-accent sm:text-sm"
                                                >
                                                    <TechIcon size={16} />
                                                    <span>{tech.name}</span>
                                                </motion.div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-7 flex items-center justify-between border-t border-border/70 pt-4">
                                        <span className="text-xs text-muted">
                                            {String(item.technologies.length).padStart(2, "0")} technologies
                                        </span>

                                        <FiArrowUpRight className="text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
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
