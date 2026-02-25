import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cards, getCardById } from "@/data/cards";

interface CardDetailProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return cards.map((card) => ({ slug: card.id }));
}

export async function generateMetadata({
    params,
}: CardDetailProps): Promise<Metadata> {
    const { slug } = await params;
    const card = getCardById(slug);
    if (!card) return { title: "カードが見つかりません" };
    return {
        title: `${card.name}の特徴・還元率・メリットまとめ`,
        description: `${card.name}の年会費、ポイント還元率、特典を詳しく解説。${card.bestFor}におすすめ。`,
    };
}

export default async function CardDetailPage({ params }: CardDetailProps) {
    const { slug } = await params;
    const card = getCardById(slug);
    if (!card) notFound();

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="text-sm text-[var(--color-text-muted)] mb-8 flex items-center gap-2">
                <Link href="/" className="hover:text-[var(--color-text-primary)]">
                    TOP
                </Link>
                <span>›</span>
                <Link href="/ranking" className="hover:text-[var(--color-text-primary)]">
                    ランキング
                </Link>
                <span>›</span>
                <span className="text-[var(--color-text-primary)]">{card.name}</span>
            </nav>

            {/* Card Header */}
            <div className="bg-white rounded-2xl card-shadow overflow-hidden mb-8">
                <div className={`h-2 bg-gradient-to-r ${card.gradient}`} />
                <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span
                                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${card.tier === "S"
                                            ? "tier-badge-s"
                                            : card.tier === "A"
                                                ? "tier-badge-a"
                                                : "tier-badge-b"
                                        }`}
                                >
                                    {card.tier}
                                </span>
                                <h1 className="text-2xl md:text-3xl font-bold">{card.name}</h1>
                            </div>
                            <p className="text-sm text-[var(--color-text-muted)]">
                                発行: {card.issuer} ｜ ブランド: {card.brand.join(" / ")}
                            </p>
                        </div>
                    </div>

                    {/* Key Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center py-4 bg-[var(--color-surface)] rounded-xl">
                            <p className="text-xs text-[var(--color-text-muted)] mb-1">年会費</p>
                            <p className="text-lg font-bold text-emerald-600">{card.annualFee}</p>
                        </div>
                        <div className="text-center py-4 bg-[var(--color-surface)] rounded-xl">
                            <p className="text-xs text-[var(--color-text-muted)] mb-1">基本還元率</p>
                            <p className="text-lg font-bold">{card.pointRate}</p>
                        </div>
                        <div className="text-center py-4 bg-[var(--color-surface)] rounded-xl">
                            <p className="text-xs text-[var(--color-text-muted)] mb-1">最大還元率</p>
                            <p className="text-lg font-bold text-blue-600">{card.maxPointRate}</p>
                        </div>
                        <div className="text-center py-4 bg-[var(--color-surface)] rounded-xl">
                            <p className="text-xs text-[var(--color-text-muted)] mb-1">申込年齢</p>
                            <p className="text-lg font-bold">
                                {card.minAge}歳{card.maxAge ? `〜${card.maxAge}歳` : "〜"}
                            </p>
                        </div>
                    </div>

                    {/* Campaign */}
                    {card.campaignNote && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-6">
                            <p className="text-sm text-amber-800 font-medium">🎁 {card.campaignNote}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Features & Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-2xl card-shadow p-6">
                    <h2 className="font-bold mb-4">✨ 主な特徴</h2>
                    <ul className="space-y-3">
                        {card.features.map((f, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                            >
                                <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white rounded-2xl card-shadow p-6">
                    <h2 className="font-bold mb-4">💡 知っておきたいポイント</h2>
                    <ul className="space-y-3">
                        {card.highlights.map((h, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                            >
                                <span className="text-blue-500 mt-0.5 shrink-0">→</span>
                                {h}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Spec Table */}
            <div className="bg-white rounded-2xl card-shadow overflow-hidden mb-8">
                <div className="py-4 px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
                    <h2 className="font-bold text-sm">📋 スペック一覧</h2>
                </div>
                <table className="w-full text-sm">
                    <tbody>
                        {[
                            ["年会費", card.annualFee],
                            ["基本還元率", card.pointRate],
                            ["最大還元率", card.maxPointRate],
                            ["国際ブランド", card.brand.join(" / ")],
                            ["発行会社", card.issuer],
                            ["申込年齢", `${card.minAge}歳${card.maxAge ? `〜${card.maxAge}歳` : "以上"}`],
                            ["海外旅行保険", card.insuranceAbroad ? "あり" : "なし"],
                            ["タッチ決済", card.touchPayment ? "対応" : "非対応"],
                            ["ナンバーレス", card.numberless ? "対応" : "非対応"],
                            ["Apple Pay / Google Pay", card.applePayGoogle ? "対応" : "非対応"],
                        ].map(([label, value]) => (
                            <tr
                                key={label}
                                className="border-b border-[var(--color-border)] last:border-b-0"
                            >
                                <td className="py-3 px-6 text-[var(--color-text-muted)] font-medium w-40">
                                    {label}
                                </td>
                                <td className="py-3 px-6">{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Best for */}
            <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-2xl p-8 text-white text-center mb-8">
                <p className="text-sm text-gray-300 mb-2">🎯 こんな人におすすめ</p>
                <p className="text-xl font-bold">{card.bestFor}</p>
            </div>

            {/* Back link */}
            <div className="text-center">
                <Link
                    href="/ranking"
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                    ← ランキングに戻る
                </Link>
            </div>
        </div>
    );
}
