import Link from "next/link";
import { cards } from "@/data/cards";
import { CardItem } from "@/components/CardItem";

export default function Home() {
  const topCards = cards.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[var(--color-gold)] rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
          <p className="text-sm font-medium text-[var(--color-gold-light)] tracking-wider uppercase mb-4">
            Credit Card Guide for Beginners
          </p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            初めてのクレカ選び、
            <br />
            <span className="text-gradient-gold">もう迷わない。</span>
          </h1>
          <p className="text-gray-300 max-w-xl text-base md:text-lg leading-relaxed mb-8">
            年会費無料・高還元率のカードを厳選比較。
            <br />
            あなたのライフスタイルにぴったりの1枚が見つかります。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/ranking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--color-primary)] font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              ランキングを見る →
            </Link>
            <Link
              href="/beginners"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-500 text-gray-200 font-medium text-sm hover:bg-white/10 transition-colors"
            >
              初心者ガイド
            </Link>
          </div>
        </div>
      </section>

      {/* Today's Top 3 */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topCards.map((card, i) => (
            <CardItem key={card.id} card={card} index={i} />
          ))}
        </div>
      </section>

      {/* Why CardNavi */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-center mb-12">
          CardNavi が選ばれる理由
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              emoji: "🎯",
              title: "初心者特化",
              desc: "専門用語を使わず、カード選びのポイントをわかりやすく解説。",
            },
            {
              emoji: "📊",
              title: "公平な比較",
              desc: "還元率・年会費・特典を横並びで比較。あなたに合う1枚が見つかります。",
            },
            {
              emoji: "🔄",
              title: "最新情報に対応",
              desc: "キャンペーンや還元率の変更をいち早く反映。常に最新の情報をお届けします。",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="text-center p-8 rounded-2xl bg-white card-shadow"
            >
              <span className="text-4xl mb-4 block">{item.emoji}</span>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Card Selection Guide CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            まだ迷っている？
          </h2>
          <p className="text-gray-300 mb-6 max-w-lg mx-auto">
            初心者ガイドでは、カード選びの3つのポイントをステップバイステップで解説しています。
          </p>
          <Link
            href="/beginners"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--color-primary)] font-semibold text-sm hover:bg-gray-100 transition-colors"
          >
            初心者ガイドを読む →
          </Link>
        </div>
      </section>
    </>
  );
}
