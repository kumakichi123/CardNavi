import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "免責事項・広告について",
    description: "CardNavi の免責事項およびアフィリエイト広告に関する開示情報です。",
};

export default function DisclaimerPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-2">免責事項・広告について</h1>
            <p className="text-sm text-[var(--color-text-muted)] mb-10">最終更新日: 2026年2月25日</p>

            <div className="space-y-8 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <section>
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-6">
                        <p className="text-sm text-amber-800 font-medium">
                            📢 当サイトはアフィリエイトプログラムに参加しており、記事内のリンクを経由してクレジットカードを発行いただいた場合、当サイトが報酬を受け取ることがあります。これはコンテンツの内容に影響しません。
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">1. アフィリエイト広告について</h2>
                    <p>当サイト（CardNavi）は、以下のアフィリエイトプログラムに参加しています。</p>
                    <ul className="mt-3 space-y-1 list-disc list-inside">
                        <li>A8.net（アフィリエイト）</li>
                    </ul>
                    <p className="mt-3">上記サービスを通じ、当サイトに掲載するリンクから商品・サービスを申し込まれた場合に、当サイトが報酬を受け取る場合があります。報酬の受領は、掲載するコンテンツの内容・順位・評価に影響を与えません。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">2. 掲載情報の正確性について</h2>
                    <p>当サイトに掲載するクレジットカードに関する情報（年会費・ポイント還元率・キャンペーン内容・審査基準等）は、運営者が調査した時点での情報です。各カード会社の都合により、予告なく変更・終了する場合があります。</p>
                    <p className="mt-3 font-medium text-[var(--color-text-primary)]">必ず各カード会社の公式サイトにて最新情報をご確認のうえ、ご自身の判断でお申し込みください。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">3. 損害への責任について</h2>
                    <p>当サイトのコンテンツを参考にして生じた損害・損失について、当サイト運営者は一切の責任を負いかねます。最終的な申し込みの判断はご自身の責任のもとで行ってください。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">4. 著作権について</h2>
                    <p>当サイトに掲載するすべてのコンテンツ（文章・画像・デザイン等）の著作権は、当サイト運営者に帰属します。無断転載・複製はお断りします。</p>
                </section>

                <section>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)] mb-3">5. 特定商取引法に基づく表記</h2>
                    <p>当サイトは情報提供を目的としたメディアであり、商品の直接販売は行っていません。アフィリエイトリンクを通じた商品・サービスの取引については、各提供社の利用規約・特定商取引法に基づく表記をご確認ください。</p>
                </section>
            </div>
        </div>
    );
}
