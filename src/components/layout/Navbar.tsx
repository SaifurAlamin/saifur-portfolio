
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    FiMenu,
    FiX,
    FiArrowUpRight,
    FiDownload,
} from "react-icons/fi";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <motion.header
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl"
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* Logo */}
                <Link
                    href="#home"
                    onClick={() => setMenuOpen(false)}
                    className="group inline-flex items-center gap-1.5 font-mono text-xl font-bold tracking-tight sm:text-2xl"
                >
                    <span className="text-accent transition-transform duration-300 group-hover:-translate-x-0.5">
                        &lt;/&gt;
                    </span>
                    <span className="font-sans tracking-tight">
                        SAIFUR
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted transition-colors hover:text-accent"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3">

                    {/* Desktop Resume */}
                    <a
                        href="/resume.pdf"
                        download="Saifur_Rahman_Mazumdar_CV.pdf"
                        className="hidden items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-4 py-2 text-sm font-semibold text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white md:inline-flex"
                    >
                        Resume
                        <FiDownload size={15} />
                    </a>

                    {/* Theme Toggle */}
                    <ThemeToggle />

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={
                            menuOpen
                                ? "Close navigation"
                                : "Open navigation"
                        }
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent md:hidden"
                    >
                        {menuOpen ? (
                            <FiX size={20} />
                        ) : (
                            <FiMenu size={20} />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-border bg-background md:hidden"
                    >
                        <div className="mx-auto flex max-w-7xl flex-col px-5 py-5">

                            {/* Mobile Navigation Links */}
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-between border-b border-border py-4 text-base font-medium transition-colors hover:text-accent"
                                    >
                                        {link.label}
                                        <FiArrowUpRight className="text-muted" />
                                    </Link>
                                </motion.div>
                            ))}

                            {/* Mobile Resume Button */}
                            <a
                                href="/resume.pdf"
                                download="Saifur_Rahman_Mazumdar_CV.pdf"
                                onClick={() => setMenuOpen(false)}
                                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                            >
                                <FiDownload size={17} />
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
