"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    FiArrowDownRight,
    FiArrowUpRight,
    FiGithub,
    FiLinkedin,
    FiCode,
    FiTerminal,
    FiLayers,
    FiDatabase,
    FiDownload,
} from "react-icons/fi";

const technologies = ["React.js", "Next.js", "Node.js", "TypeScript"];

const expertise = [
    { icon: FiCode, name: "Frontend" },
    { icon: FiLayers, name: "Backend" },
    { icon: FiDatabase, name: "Database" },
    { icon: FiTerminal, name: "Development Tools" },
];

export default function Hero() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section
            id="home"
            className="relative isolate flex min-h-[calc(100svh-73px)] items-center overflow-hidden"
        >
            {/* Ambient background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="hero-grid absolute inset-0 opacity-40" />
                <div className="absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-blue-500/10 blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[120px]" />
            </div>

            <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:py-20">
                {/* Left content */}
                <div className="relative z-10">
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.6 }}
                        className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/80 px-4 py-2 backdrop-blur-md"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        </span>

                        <span className="text-xs font-medium tracking-wide text-muted sm:text-sm">
                            FULL STACK DEVELOPER · BANGLADESH
                        </span>
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.65, delay: 0.1 }}
                        className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm"
                    >
                        Engineering solutions for the modern web
                    </motion.p>

                    {/* Main Heading */}
                    <motion.h1
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.75, delay: 0.2 }}
                        className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-6xl xl:text-[64px]"
                    >
                        Building modern web applications{" "}
                        <span className="hero-gradient-text">
                            that make an impact.
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.7, delay: 0.35 }}
                        className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8"
                    >
                        I&apos;m a Full Stack Developer focused on building modern,
                        scalable, and user-friendly web applications. I combine
                        frontend development with reliable backend engineering
                        to create practical solutions, from interactive interfaces
                        to enterprise business applications.
                    </motion.p>

                    {/* Technology chips */}
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.7, delay: 0.45 }}
                        className="mt-6 flex flex-wrap gap-2"
                    >
                        {technologies.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-lg border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
                            >
                                {tech}
                            </span>
                        ))}
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.7, delay: 0.55 }}
                        className="mt-8 flex flex-wrap items-center gap-3.5"
                    >
                        <Link
                            href="#projects"
                            className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30"
                        >
                            Explore My Work
                            <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>

                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                        >
                            Let&apos;s Talk
                            <FiArrowDownRight />
                        </Link>

                        <a
                            href="/resume.pdf"
                            download="Saifur_Rahman_Mazumdar_CV.pdf"
                            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                        >
                            <FiDownload size={16} />
                            resume
                        </a>
                    </motion.div>

                    {/* Social links */}
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.7, delay: 0.65 }}
                        className="mt-10 flex items-center gap-5"
                    >
                        <span className="text-xs font-medium uppercase tracking-widest text-muted">
                            Find me on
                        </span>

                        <Link
                            href="https://github.com/SaifurAlamin"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profile"
                            className="text-muted transition-colors hover:text-accent"
                        >
                            <FiGithub size={21} />
                        </Link>

                        <Link
                            href="https://www.linkedin.com/in/saifur-rahman-4a158734a/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profile"
                            className="text-muted transition-colors hover:text-accent"
                        >
                            <FiLinkedin size={21} />
                        </Link>
                    </motion.div>
                </div>

                {/* Right visual */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.92, x: 30 }
                    }
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                    className="relative mx-auto w-full max-w-[500px]"
                >
                    <div className="absolute inset-10 rounded-full bg-blue-500/15 blur-[90px]" />

                    <motion.div
                        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative rounded-3xl border border-border bg-surface/75 p-4 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl sm:p-6"
                    >
                        {/* Window header */}
                        <div className="flex items-center justify-between border-b border-border pb-4">
                            <div className="flex gap-2">
                                <span className="h-3 w-3 rounded-full bg-red-400" />
                                <span className="h-3 w-3 rounded-full bg-amber-400" />
                                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                            </div>

                            <span className="text-xs font-medium text-muted">
                                developer.ts
                            </span>

                            <FiTerminal className="text-muted" />
                        </div>

                        {/* Code visual */}
                        <div className="space-y-5 py-6 font-mono text-xs leading-7 sm:text-sm">
                            <div>
                                <p className="text-muted">
                                    <span className="text-purple-500">const</span>{" "}
                                    developer = {"{"}
                                </p>

                                <div className="pl-5">
                                    <p>
                                        <span className="text-sky-500">name</span>:{" "}
                                        <span className="text-emerald-500">
                                            &quot;Saifur Rahman&quot;
                                        </span>,
                                    </p>
                                    <p>
                                        <span className="text-sky-500">role</span>:{" "}
                                        <span className="text-emerald-500">
                                            &quot;Full Stack Developer&quot;
                                        </span>,
                                    </p>
                                    <p>
                                        <span className="text-sky-500">focus</span>:{" "}
                                        <span className="text-emerald-500">
                                            &quot;Business Applications&quot;
                                        </span>,
                                    </p>
                                    <p>
                                        <span className="text-sky-500">approach</span>:{" "}
                                        <span className="text-emerald-500">
                                            &quot;Build. Improve. Deliver.&quot;
                                        </span>
                                    </p>
                                </div>

                                <p className="text-muted">{"}"}</p>
                            </div>

                            <div className="rounded-xl border border-border bg-background p-4">
                                <div className="mb-3 flex items-center gap-2 text-muted">
                                    <FiCode />
                                    <span className="text-[11px]">
                                        Development areas
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    {expertise.map(({ icon: Icon, name }) => (
                                        <div
                                            key={name}
                                            className="flex items-center gap-2 rounded-lg border border-border p-3"
                                        >
                                            <Icon className="text-accent" size={16} />
                                            <span className="text-xs font-medium">
                                                {name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <p className="text-muted">
                                <span className="text-purple-500">return</span>{" "}
                                <span className="text-emerald-500">
                                    &quot;Let&apos;s build something great.&quot;
                                </span>;
                            </p>
                        </div>
                    </motion.div>

                    {/* Floating badge */}
                    <motion.div
                        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-3 top-14 rounded-2xl border border-border bg-surface p-4 shadow-xl sm:-right-8"
                    >
                        <FiCode className="mb-2 text-2xl text-accent" />
                        <p className="text-xs font-bold">Clean Code</p>
                        <p className="text-[10px] text-muted">
                            Built with purpose
                        </p>
                    </motion.div>

                    <motion.div
                        animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -bottom-6 -left-3 rounded-2xl border border-border bg-surface px-5 py-4 shadow-xl sm:-left-8"
                    >
                        <p className="text-xs text-muted">Development approach</p>
                        <p className="mt-1 text-sm font-bold text-accent">
                            Learn · Build · Improve
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}