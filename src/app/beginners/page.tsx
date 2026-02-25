import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "初めてのクレジットカードの選び方ガイド",
    description:
        "クレジットカード初心者のための完全ガイド。年会費・還元率・ブランドの選び方を3ステップで解説。",
};

const steps = [
    {
        num: "01",
        title: "年会費は「永年無料」を選ぶ",
        desc: "クレジットカードの年会費には「永年無料」「実質無料（条件付き）」「初年度無料」の3タイプがあります。初めての1枚は維持コストがゼロの「永年無料」を選びましょう。使わなくなっても年会費が発生しないので安心です。",
        tip: "「実質無料」は年1回の利用が条件など、忘れると翌年有料になるケースがあります。",
    },
    {
        num: "02",
        title: "ポイント還元率は1.0%以上が目安",
        desc: "多くのカードの基本還元率は0.5%ですが、JCB CARD Wや楽天カードなど1.0%以上のカードも年会費無料で手に入ります。月5万円の利用で年間6,000円のポイント差が生まれるので、還元率は重要です。",
        tip: "特定の店舗で還元率がUPする特約店制度にも注目。コンビニ利用が多い人は三井住友カード(NL)が最大7%還元です。",
    },
    {
        num: "03",
        title: "自分のライフスタイルに合ったカードを選ぶ",
        desc: "楽天をよく使うなら楽天カード、コンビニ利用が多いなら三井住友カード(NL)、ネットショッピング派ならJCB CARD W。「自分がどこでお金を使うか」を基準に選ぶのが最も効率的です。",
        tip: "迷ったら「JCB CARD W」か「三井住友カード(NL)」がオールラウンドでおすすめ。",
    },
];

const faqs = [
    {
        q: "クレジットカードの審査は厳しい？",
        a: "年会費無料カードの審査は比較的通りやすいです。アルバイトや学生でも申し込めるカードが多くあります。ただし、過去に延滞歴がある場合は注意が必要です。",
    },
    {
        q: "カードは何枚持つのがいい？",
        a: "初心者はまず1枚から。慣れてきたらメインとサブの2枚持ちがおすすめです。メインは還元率重視、サブは旅行保険や特典重視で使い分けると効率的です。",
    },
    {
        q: "ポイントの有効期限はある？",
        a: "カードによって異なります。楽天ポイントは最後の獲得から1年間自動延長、Vポイントは2年間など。頻繁に使っていれば実質無期限になるカードが多いです。",
    },
    {
        q: "不正利用されたらどうなる？",
        a: "ほとんどのカード会社には不正利用補償があり、届け出から60日以内の被害は全額補償されます。ナンバーレスカードを選ぶとセキュリティがさらに向上します。",
    },
];

export default function BeginnersPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Page Header */}
            <div className="text-center mb-16">
                <p className="text-sm font-medium text-[var(--color-gold)] tracking-wider uppercase mb-3">
                    Beginner&apos;s Guide
                </p>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    初めてのクレカ選び
                    <br className="md:hidden" />
                    <span className="text-gradient-gold">完全ガイド</span>
                </h1>
                <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                    たった3つのポイントを押さえるだけで、
                    <br className="hidden md:block" />
                    自分にぴったりのカードが見つかります。
                </p>
            </div>

            {/* Steps */}
            <div className="space-y-8 mb-20">
                {steps.map((step) => (
                    <div key={step.num} className="bg-white rounded-2xl card-shadow p-6 md:p-8">
                        <div className="flex items-start gap-4 md:gap-6">
                            <span className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold">
                                {step.num}
                            </span>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold mb-3">{step.title}</h2>
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-4">
                                    {step.desc}
                                </p>
                                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                                    <p className="text-xs text-blue-700">💡 {step.tip}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* FAQ */}
            <div className="mb-16">
                <h2 className="text-2xl font-bold text-center mb-8">
                    よくある質問
                </h2>
                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div key={faq.q} className="bg-white rounded-2xl card-shadow p-6">
                            <h3 className="font-bold mb-2 flex items-start gap-2">
                                <span className="text-[var(--color-gold)] shrink-0">Q.</span>
                                {faq.q}
                            </h3>
                            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed pl-6">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <Link
                    href="/ranking"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:opacity-90 transition-opacity"
                >
                    おすすめランキングを見る →
                </Link>
            </div>
        </div>
    );
}
