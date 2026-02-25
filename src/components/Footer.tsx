import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-[var(--color-primary)] text-gray-400 mt-20">
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <span className="text-xl font-bold text-white">
                            <span className="text-gradient-gold">Card</span>Navi
                        </span>
                        <p className="mt-3 text-sm leading-relaxed">
                            クレジットカード初心者のための
                            <br />
                            比較・ランキングメディア
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-semibold text-sm mb-4">コンテンツ</h3>
                        <nav className="flex flex-col gap-2 text-sm">
                            <Link href="/ranking" className="hover:text-white transition-colors">
                                カードランキング
                            </Link>
                            <Link href="/beginners" className="hover:text-white transition-colors">
                                初心者ガイド
                            </Link>
                        </nav>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white font-semibold text-sm mb-4">運営情報</h3>
                        <nav className="flex flex-col gap-2 text-sm">
                            <Link href="/disclaimer" className="hover:text-white transition-colors">
                                免責事項・広告について
                            </Link>
                            <Link href="/privacy" className="hover:text-white transition-colors">
                                プライバシーポリシー
                            </Link>
                        </nav>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-gray-700 text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} CardNavi. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
