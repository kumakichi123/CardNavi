export interface Card {
    id: string;
    name: string;
    issuer: string;
    annualFee: string;
    pointRate: string;
    pointRateNum: number;
    brand: string[];
    features: string[];
    bestFor: string;
    highlights: string[];
    rank: number;
    tier: "S" | "A" | "B";
    maxPointRate: string;
    minAge: number;
    maxAge: number | null;
    insuranceAbroad: boolean;
    touchPayment: boolean;
    numberless: boolean;
    applePayGoogle: boolean;
    campaignNote: string;
    color: string;
    gradient: string;
}

export const cards: Card[] = [
    {
        id: "jcb-card-w",
        name: "JCB CARD W",
        issuer: "JCB",
        annualFee: "永年無料",
        pointRate: "1.0%",
        pointRateNum: 1.0,
        brand: ["JCB"],
        features: [
            "基本還元率1.0%の高還元",
            "スタバで最大5.5%還元",
            "Amazon.co.jpで2.0%還元",
            "セブン-イレブンで2.0%還元",
        ],
        bestFor: "ネットショッピングが多い人",
        highlights: [
            "18〜39歳限定の申込み（発行後は40歳以上も継続可）",
            "Oki Dokiポイントが通常の2倍貯まる",
            "パートナー店で最大21倍のポイント",
        ],
        rank: 1,
        tier: "S",
        maxPointRate: "最大10.5%",
        minAge: 18,
        maxAge: 39,
        insuranceAbroad: true,
        touchPayment: true,
        numberless: true,
        applePayGoogle: true,
        campaignNote: "新規入会でAmazonギフトカード最大10,000円分プレゼント",
        color: "#1a73e8",
        gradient: "from-blue-600 to-indigo-700",
    },
    {
        id: "smbc-nl",
        name: "三井住友カード（NL）",
        issuer: "三井住友カード",
        annualFee: "永年無料",
        pointRate: "0.5%",
        pointRateNum: 0.5,
        brand: ["Visa", "Mastercard"],
        features: [
            "対象コンビニ・飲食店でスマホタッチ決済最大7%還元",
            "ナンバーレスで高セキュリティ",
            "最短10秒で即時発行",
            "学生ポイントで対象サブスク最大10%還元",
        ],
        bestFor: "コンビニ・飲食店をよく使う人",
        highlights: [
            "セブン-イレブン、ローソン、マクドナルドなどで最大7%",
            "カード番号が券面に記載されないナンバーレス仕様",
            "最短10秒の即時発行に対応",
        ],
        rank: 2,
        tier: "S",
        maxPointRate: "最大7%",
        minAge: 18,
        maxAge: null,
        insuranceAbroad: true,
        touchPayment: true,
        numberless: true,
        applePayGoogle: true,
        campaignNote: "新規入会&利用で最大5,000円相当のVポイント",
        color: "#00a650",
        gradient: "from-emerald-500 to-teal-600",
    },
    {
        id: "rakuten-card",
        name: "楽天カード",
        issuer: "楽天カード",
        annualFee: "永年無料",
        pointRate: "1.0%",
        pointRateNum: 1.0,
        brand: ["Visa", "Mastercard", "JCB", "AMEX"],
        features: [
            "どこで使っても還元率1.0%",
            "楽天市場でポイント最大16.5倍",
            "楽天トラベルで2倍",
            "新規入会で5,000ポイント進呈",
        ],
        bestFor: "楽天経済圏を使う人・万能カードが欲しい人",
        highlights: [
            "16年連続顧客満足度No.1",
            "楽天市場と組み合わせるとポイント爆増",
            "4ブランドから選べる",
        ],
        rank: 3,
        tier: "S",
        maxPointRate: "最大16.5%",
        minAge: 18,
        maxAge: null,
        insuranceAbroad: true,
        touchPayment: true,
        numberless: false,
        applePayGoogle: true,
        campaignNote: "新規入会&利用で5,000ポイント進呈",
        color: "#bf0000",
        gradient: "from-red-600 to-rose-700",
    },
    {
        id: "paypay-card",
        name: "PayPayカード",
        issuer: "PayPayカード",
        annualFee: "永年無料",
        pointRate: "1.0%",
        pointRateNum: 1.0,
        brand: ["Visa", "Mastercard", "JCB"],
        features: [
            "基本還元率1.0%",
            "Yahoo!ショッピングで最大5%還元",
            "PayPay残高にチャージ可能",
            "PayPayあと払いで還元率UP",
        ],
        bestFor: "PayPay・Yahoo!ショッピングを使う人",
        highlights: [
            "PayPayとの相性が最強",
            "Yahoo!ショッピングで高還元",
            "ナンバーレスカードで安全",
        ],
        rank: 4,
        tier: "A",
        maxPointRate: "最大5%",
        minAge: 18,
        maxAge: null,
        insuranceAbroad: false,
        touchPayment: true,
        numberless: true,
        applePayGoogle: true,
        campaignNote: "新規入会&3回利用で最大5,000ポイント",
        color: "#ff0033",
        gradient: "from-red-500 to-pink-600",
    },
    {
        id: "epos-card",
        name: "エポスカード",
        issuer: "丸井グループ",
        annualFee: "永年無料",
        pointRate: "0.5%",
        pointRateNum: 0.5,
        brand: ["Visa"],
        features: [
            "全国10,000店以上で優待割引",
            "海外旅行傷害保険が自動付帯",
            "年間50万円以上でゴールド招待あり",
            "マルイでの買い物が10%OFF（年4回）",
        ],
        bestFor: "優待特典を使いたい人・海外旅行に行く人",
        highlights: [
            "自動付帯の海外旅行傷害保険（最大500万円）",
            "カラオケ・映画・飲食店など幅広い優待",
            "ゴールドへのインビテーションで年会費無料のまま格上げ",
        ],
        rank: 5,
        tier: "A",
        maxPointRate: "最大2.5%",
        minAge: 18,
        maxAge: null,
        insuranceAbroad: true,
        touchPayment: true,
        numberless: false,
        applePayGoogle: true,
        campaignNote: "Webからの入会で2,000ポイントプレゼント",
        color: "#e60012",
        gradient: "from-red-600 to-orange-600",
    },
];

export function getCardById(id: string): Card | undefined {
    return cards.find((c) => c.id === id);
}

export function getCardsByTier(tier: "S" | "A" | "B"): Card[] {
    return cards.filter((c) => c.tier === tier);
}
