import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "プライバシーポリシー",
    description: "CardNavi のプライバシーポリシーです。",
};

export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-2">プライバシーポリシー</h1>
            <p className="text-sm text-[var(--color-text-muted)] mb-10">最終更新日: 2026年2月25日</p>

            <div className="space-y-8 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">1. 個人情報の収集について</h2>
                    <p>当サイト（CardNavi）では、お問い合わせフォームなどを通じてお名前・メールアドレス等の個人情報をご提供いただく場合があります。これらの情報は、お問い合わせへの対応のみに使用し、第三者への提供は行いません。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">2. アクセス解析ツールについて</h2>
                    <p>当サイトでは、Google Analytics などのアクセス解析サービスを利用する場合があります。これらのサービスは、Cookieを使用してトラフィックデータを収集します。収集される情報は匿名であり、特定の個人を識別するものではありません。お客様はブラウザの設定でCookieを無効化することができます。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">3. 広告について</h2>
                    <p>当サイトは、A8.net 等のアフィリエイトプログラムに参加しています。第三者がCookieを使用して広告を配信することがあります。詳細については各アフィリエイトサービスのプライバシーポリシーをご確認ください。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">4. 免責事項</h2>
                    <p>当サイトに掲載するカード情報（年会費・還元率・キャンペーン等）は、運営者が調査した時点での情報です。最新情報は必ず各カード会社の公式サイトでご確認ください。掲載情報の正確性については万全を期しておりますが、その内容の完全性・正確性を保証するものではありません。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">5. プライバシーポリシーの変更</h2>
                    <p>当サイトは、必要に応じてプライバシーポリシーを変更することがあります。変更後のポリシーは、当サイトに掲載した時点で効力が生じるものとします。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">6. お問い合わせ</h2>
                    <p>プライバシーポリシーに関するお問い合わせは、当サイトのお問い合わせフォームよりご連絡ください。</p>
                </section>
            </div>
        </div>
    );
}
