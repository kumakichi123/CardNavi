import Link from "next/link";
import type { Card } from "@/data/cards";

function TierBadge({ tier }: { tier: "S" | "A" | "B" }) {
    const cls =
        tier === "S"
            ? "tier-badge-s"
            : tier === "A"
                ? "tier-badge-a"
                : "tier-badge-b";
    return (
        <span
            className={`${cls} inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold`}
        >
            {tier}
        </span>
    );
}

export function CardItem({
    card,
    index,
}: {
    card: Card;
    index: number;
}) {
    return (
        <div
            className="bg-white rounded-2xl card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden group"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Top color bar */}
            <div
                className={`h-1.5 bg-gradient-to-r ${card.gradient}`}
            />

            <div className="p-6">
                {/* Header row */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-[var(--color-text-muted)]">
                            {card.rank}
                        </span>
                        <div>
                            <h3 className="font-bold text-lg leading-tight">
                                {card.name}
                            </h3>
                            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                                {card.issuer}
                            </p>
                        </div>
                    </div>
                    <TierBadge tier={card.tier} />
                </div>

                {/* Key stats */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className="text-center py-3 bg-[var(--color-surface)] rounded-xl">
                        <p className="text-xs text-[var(--color-text-muted)] mb-1">
                            年会費
                        </p>
                        <p className="text-sm font-bold text-emerald-600">
                            {card.annualFee}
                        </p>
                    </div>
                    <div className="text-center py-3 bg-[var(--color-surface)] rounded-xl">
                        <p className="text-xs text-[var(--color-text-muted)] mb-1">
                            還元率
                        </p>
                        <p className="text-sm font-bold">{card.pointRate}</p>
                    </div>
                    <div className="text-center py-3 bg-[var(--color-surface)] rounded-xl">
                        <p className="text-xs text-[var(--color-text-muted)] mb-1">
                            最大
                        </p>
                        <p className="text-sm font-bold text-blue-600">
                            {card.maxPointRate}
                        </p>
                    </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-5">
                    {card.features.slice(0, 3).map((f, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                        >
                            <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                            {f}
                        </li>
                    ))}
                </ul>

                {/* Best for */}
                <p className="text-xs text-[var(--color-text-muted)] mb-4">
                    🎯 {card.bestFor}
                </p>

                {/* Brands */}
                <div className="flex items-center gap-2 mb-5">
                    {card.brand.map((b) => (
                        <span
                            key={b}
                            className="text-[10px] px-2 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] font-medium"
                        >
                            {b}
                        </span>
                    ))}
                </div>

                {/* Campaign note */}
                {card.campaignNote && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                        <p className="text-xs text-amber-800">
                            🎁 {card.campaignNote}
                        </p>
                    </div>
                )}

                {/* CTA */}
                <Link
                    href={`/card/${card.id}`}
                    className="block w-full text-center py-3 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                    詳しく見る →
                </Link>
            </div>
        </div>
    );
}
