
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
    FiMail,
    FiLinkedin,
    FiGithub,
    FiArrowUpRight,
    FiCopy,
    FiCheck,
    FiMessageCircle,
} from "react-icons/fi";
import { useState } from "react";

const EMAIL = "saifur.bzl@gmail.com";

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-background px-5 py-24 lg:px-8 lg:py-32"
        >
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[130px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 25,
                    }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-surface p-8 text-center shadow-2xl shadow-blue-950/5 sm:p-14 lg:p-20"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent">
                        <FiMessageCircle />
                        Get in touch
                    </span>

                    <h2 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Have a project in
                        <span className="hero-gradient-text"> mind?</span>
                    </h2>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                        Whether you have an exciting project, a development
                        opportunity or simply want to connect, I&apos;d be happy to
                        hear from you.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <a
                            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's Connect")}`}
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <FiMail size={18} />
                            Send Me an Email
                            <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>

                        <button
                            type="button"
                            onClick={copyEmail}
                            className="inline-flex items-center justify-center gap-3 rounded-full border border-border px-8 py-4 text-sm font-semibold transition-all duration-300 hover:border-accent hover:text-accent"
                        >
                            {copied ? <FiCheck /> : <FiCopy />}
                            {copied ? "Email Copied!" : "Copy Email"}
                        </button>
                    </div>

                    <div className="mx-auto my-12 h-px max-w-xl bg-border" />

                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                        Connect with me
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="https://www.linkedin.com/in/saifur-rahman-4a158734a/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-all hover:border-accent hover:text-accent"
                        >
                            <FiLinkedin size={18} />
                            LinkedIn
                        </Link>

                        <Link
                            href="https://github.com/SaifurAlamin"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-all hover:border-accent hover:text-accent"
                        >
                            <FiGithub size={18} />
                            GitHub
                        </Link>

                        <Link
                            href="https://wa.me/8801837697104"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-all hover:border-accent hover:text-accent"
                        >
                            <FiMessageCircle size={18} />
                            WhatsApp
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
