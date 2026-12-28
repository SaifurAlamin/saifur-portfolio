
import Link from "next/link";
import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

const currentYear = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="border-t border-border bg-background px-5 py-8 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
                <Link href="#home" className="inline-flex items-center gap-1.5 text-2xl font-bold tracking-tight">
                    <span className="font-mono text-accent">&lt;/&gt;</span>
                    <span>SAIFUR</span>
                </Link>

                <p className="text-center text-xs text-muted">
                    © {currentYear} Saifur Rahman. All rights reserved.
                </p>

                <div className="flex items-center gap-5">
                    <Link
                        href="https://github.com/SaifurAlamin"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-muted transition-colors hover:text-accent"
                    >
                        <FiGithub size={19} />
                    </Link>

                    <Link
                        href="https://www.linkedin.com/in/saifur-rahman-4a158734a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-muted transition-colors hover:text-accent"
                    >
                        <FiLinkedin size={19} />
                    </Link>

                    <Link
                        href="#home"
                        aria-label="Back to top"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all hover:border-accent hover:text-accent"
                    >
                        <FiArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
