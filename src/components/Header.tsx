"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 glass border-b border-[var(--color-border)]">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="text-xl font-bold tracking-tight">
                        <span className="text-gradient-gold">Card</span>
                        <span className="text-[var(--color-text-primary)]">Navi</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--color-text-secondary)]">
                    <Link
                        href="/ranking"
                        className="hover:text-[var(--color-text-primary)] transition-colors"
                    >
                        ランキング
                    </Link>
                    <Link
                        href="/beginners"
                        className="hover:text-[var(--color-text-primary)] transition-colors"
                    >
                        初心者ガイド
                    </Link>
                    <Link
                        href="/ranking"
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                        カードを探す →
                    </Link>
                </nav>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden p-2 text-[var(--color-text-secondary)]"
                    aria-label="メニュー"
                >
                    <svg
                        width="24"
                        height="24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        {open ? (
                            <path d="M6 6l12 12M6 18L18 6" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Nav */}
            {open && (
                <div className="md:hidden glass border-t border-[var(--color-border)] animate-fade-in">
                    <nav className="flex flex-col px-4 py-4 gap-4 text-sm font-medium text-[var(--color-text-secondary)]">
                        <Link
                            href="/ranking"
                            onClick={() => setOpen(false)}
                            className="py-2 hover:text-[var(--color-text-primary)]"
                        >
                            ランキング
                        </Link>
                        <Link
                            href="/beginners"
                            onClick={() => setOpen(false)}
                            className="py-2 hover:text-[var(--color-text-primary)]"
                        >
                            初心者ガイド
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
