import type { Metadata } from "next";
import { cards } from "@/data/cards";
import { CardItem } from "@/components/CardItem";

export const metadata: Metadata = {
    title: "おすすめクレジットカードランキング",
    description:
        "年会費無料のおすすめクレジットカードをランキング形式で紹介。還元率・特典・使いやすさで徹底比較。",
};

export default function RankingPage() {
    const sCards = cards.filter((c) => c.tier === "S");
    const aCards = cards.filter((c) => c.tier === "A");

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            {/* Page Header */}
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    おすすめカードランキング
                </h1>
                <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                    年会費無料・高還元率のクレジットカードを厳選。
                    <br />
                    Sランクは迷ったらコレ！という鉄板カードです。
                </p>
            </div>

            {/* Quick Comparison Table */}
            <div className="bg-white rounded-2xl card-shadow overflow-hidden mb-12">
                <div className="py-4 px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
                    <h2 className="font-bold text-sm text-[var(--color-text-secondary)]">
                        📊 かんたん比較表
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-[var(--color-border)]">
                                <th className="text-left py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    カード名
                                </th>
                                <th className="text-center py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    Tier
                                </th>
                                <th className="text-center py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    年会費
                                </th>
                                <th className="text-center py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    還元率
                                </th>
                                <th className="text-center py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    最大還元
                                </th>
                                <th className="text-center py-3 px-4 font-medium text-[var(--color-text-muted)]">
                                    ブランド
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {cards.map((card) => (
                                <tr
                                    key={card.id}
                                    className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-surface)] transition-colors"
                                >
                                    <td className="py-3 px-4 font-medium">{card.name}</td>
                                    <td className="py-3 px-4 text-center">
                                        <span
                                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${card.tier === "S"
                                                    ? "tier-badge-s"
                                                    : card.tier === "A"
                                                        ? "tier-badge-a"
                                                        : "tier-badge-b"
                                                }`}
                                        >
                                            {card.tier}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-center text-emerald-600 font-medium">
                                        {card.annualFee}
                                    </td>
                                    <td className="py-3 px-4 text-center font-medium">
                                        {card.pointRate}
                                    </td>
                                    <td className="py-3 px-4 text-center text-blue-600 font-medium">
                                        {card.maxPointRate}
                                    </td>
                                    <td className="py-3 px-4 text-center text-[var(--color-text-muted)]">
                                        {card.brand.join(" / ")}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* S Tier */}
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <span className="tier-badge-s inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold">
                        S
                    </span>
                    <div>
                        <h2 className="text-xl font-bold">Sランク — 迷ったらコレ！</h2>
                        <p className="text-xs text-[var(--color-text-muted)]">
                            総合力が高く、初心者に最もおすすめできるカード
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sCards.map((card, i) => (
                        <CardItem key={card.id} card={card} index={i} />
                    ))}
                </div>
            </div>

            {/* A Tier */}
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <span className="tier-badge-a inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold">
                        A
                    </span>
                    <div>
                        <h2 className="text-xl font-bold">
                            Aランク — 用途に合えば最強
                        </h2>
                        <p className="text-xs text-[var(--color-text-muted)]">
                            特定の使い方で輝く優秀カード
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {aCards.map((card, i) => (
                        <CardItem key={card.id} card={card} index={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
