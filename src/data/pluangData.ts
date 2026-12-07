export interface NavDropdownGroup {
  heading?: string;
  items: { label: string; description?: string; href: string; badge?: string }[];
}

export interface NavItemConfig {
  id: string;
  label: string;
  href?: string;
  hasDropdown?: boolean;
  groups?: NavDropdownGroup[];
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'investment',
    label: 'Investment',
    hasDropdown: true,
    groups: [
      {
        heading: 'Invest',
        items: [
          { label: 'ID Stocks', description: '950+ IDX equities', href: '#invest-beyond' },
          { label: 'US Stocks', description: '650+ fractional US shares', href: '#invest-beyond' },
          { label: 'Options', description: 'US stock options trading', href: '#updates' },
          { label: 'Crypto', description: '620+ crypto assets', href: '#invest-beyond' },
          { label: 'Crypto Futures', description: 'Up to 25x leverage', href: '#updates' },
          { label: 'Gold & Silver', description: 'Digital gold & silver ETFs', href: '#invest-beyond' },
          { label: 'Mutual Funds', description: 'Curated funds in IDR', href: '#invest-beyond' },
          { label: 'Commodities', description: 'Global commodities', href: '#invest-beyond' },
        ],
      },
      {
        heading: 'Save & Spend',
        items: [
          { label: 'USD Yield', description: 'Up to 3.38% p.a.', href: '#invest-beyond' },
          { label: 'IDR Reward', description: 'Up to 2.50% p.a.', href: '#invest-beyond' },
          { label: 'USDT Earn', description: 'Up to 2.18% APR', href: '#invest-beyond' },
          { label: 'Crypto Staking', description: 'Up to 11.3% APR', href: '#invest-beyond' },
          { label: 'QRIS Pay', description: 'Pay from IDR cash', href: '#invest-beyond', badge: 'Soon' },
        ],
      },
    ],
  },
  {
    id: 'features',
    label: 'Features',
    hasDropdown: true,
    groups: [
      {
        heading: 'Trading Suite',
        items: [
          { label: 'Aura AI', description: 'AI-powered market insights', href: '#features' },
          { label: 'Advanced Order', description: 'Limit, Stop Loss & OCO', href: '#features' },
          { label: 'Leverage', description: 'Up to 25x buying power', href: '#features' },
          { label: '24-Hour Market', description: 'Extended US stock hours', href: '#features' },
          { label: 'Agentic Trading', description: 'Connect AI agents safely', href: '#platforms' },
          { label: 'Pluang Web Trading', description: 'TradingView desktop terminal', href: 'https://trade.pluang.com/login' },
        ],
      },
    ],
  },
  { id: 'fees', label: 'Fees', href: '#fees' },
  { id: 'safety', label: 'Safety', href: '#safety' },
  {
    id: 'academy',
    label: 'Academy',
    hasDropdown: true,
    groups: [
      {
        heading: 'Learn & Research',
        items: [
          { label: 'Blog', description: 'Market analysis & guides', href: 'https://pluang.com/akademi/blog' },
          { label: 'News & Analysis', description: 'Daily market briefs', href: 'https://pluang.com/akademi/berita-analisis' },
          { label: 'Learn', description: 'Investing fundamentals', href: 'https://pluang.com/akademi/pelajari' },
          { label: 'Glossary', description: 'Financial terms dictionary', href: 'https://pluang.com/akademi/kamus' },
        ],
      },
    ],
  },
  {
    id: 'more',
    label: 'More',
    hasDropdown: true,
    groups: [
      {
        heading: 'Company & Tools',
        items: [
          { label: 'About Us', href: 'https://pluang.com/en/tentang-pluang' },
          { label: 'Currency & Crypto Converters', href: 'https://pluang.com/en/tools' },
          { label: 'Help Center & FAQ', href: 'https://pluang.com/en/help' },
          { label: 'Promo & Referral', href: 'https://pluang.com/en/promo-referral/promo' },
          { label: 'Contact Pluang', href: 'https://pluang.com/en/hubungi-pluang' },
        ],
      },
    ],
  },
];

export const REGULATORY_LOGOS = [
  { name: 'CFX', src: '/assets/pluang/cfxLogoGray.webp', alt: 'CFX logo' },
  { name: 'CCI', src: '/assets/pluang/cciLogoGray.webp', alt: 'CCI logo' },
  { name: 'JFX', src: '/assets/pluang/jfxLogoGray.webp', alt: 'JFX logo' },
  { name: 'KBI', src: '/assets/pluang/kbiLogoGray.webp', alt: 'KBI logo' },
  { name: 'ICDX', src: '/assets/pluang/icdxLogoGray.webp', alt: 'ICDX logo' },
  { name: 'ICH', src: '/assets/pluang/indoClearLogoGray.webp', alt: 'Indonesia Clearing House logo' },
];

export interface InvestProductCard {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  badge?: string;
}

export const INVEST_PRODUCTS: InvestProductCard[] = [
  {
    id: 'id-stocks',
    title: 'Indonesian Stocks',
    description: 'Invest in 950+ ID stocks and capture opportunities in the local market',
    image: '/assets/pluang/IndonCard.webp',
    href: 'https://pluang.com/en/produk/saham-indonesia',
  },
  {
    id: 'us-stocks',
    title: 'US Stocks',
    description: 'Build your portfolio with 650+ stocks from leading US companies',
    image: '/assets/pluang/StocksCard.webp',
    href: 'https://pluang.com/en/produk/pluang-us-stocks',
  },
  {
    id: 'crypto',
    title: 'Crypto',
    description: 'Trade 620+ crypto assets in fast-moving markets',
    image: '/assets/pluang/CryptoCard.webp',
    href: 'https://pluang.com/en/produk/pluang-crypto',
  },
  {
    id: 'gold-silver',
    title: 'Gold and Silver',
    description: 'Explore digital gold, silver ETFs, and more ways to diversify',
    image: '/assets/pluang/GoldSlvrCard.webp',
    href: 'https://pluang.com/en/produk/pluang-emas',
  },
];

export const SAVE_SPEND_PRODUCTS: InvestProductCard[] = [
  {
    id: 'usd-yield',
    title: 'USD Yield',
    description: 'Earn up to 3.38% p.a. on your USD Cash',
    image: '/assets/pluang/yieldCard.webp',
    href: 'https://pluang.com/en/fitur/usd-yield',
  },
  {
    id: 'idr-reward',
    title: 'IDR Reward',
    description: 'Earn more on your IDR with up to 2.50% p.a.',
    image: '/assets/pluang/idrYieldCard.webp',
    href: 'https://pluang.com/en/fitur/idr-reward',
  },
  {
    id: 'usdt-earn',
    title: 'USDT Earn',
    description: 'Make more of your USDT with up to 2.18% APR',
    image: '/assets/pluang/usdtEarnCard.webp',
    href: 'https://pluang.com/en/fitur/usdt-earn',
  },
  {
    id: 'crypto-staking',
    title: 'Crypto Staking',
    description: 'Stake your crypto and earn up to 11.3% APR',
    image: '/assets/pluang/stakingCard.webp',
    href: 'https://pluang.com/en/fitur/staking',
  },
  {
    id: 'qris-pay',
    title: 'QRIS Pay',
    badge: 'Coming Soon',
    description: 'Pay for everyday purchases directly with your IDR Cash',
    image: '/assets/pluang/qrisCard.webp',
    href: '#invest-beyond',
  },
  {
    id: 'more-to-come',
    title: 'More to come',
    description: 'New features for saving, spending, and beyond are on the way',
    image: '/assets/pluang/moreComeCard.webp',
    href: '#invest-beyond',
  },
];

export type AssetTicker = 'BTC' | 'NVDA' | 'BBCA' | 'GOLD';
export type TimeframeKey = '24H' | '1W' | '1M' | '3M' | 'YTD' | '1Y' | '5Y';

export interface AssetChartConfig {
  ticker: AssetTicker;
  name: string;
  pairLabel: string;
  icon: string;
  href: string;
  series: Record<TimeframeKey, {
    price: string;
    change: string;
    positive: boolean;
    points: number[];
    labels: string[];
  }>;
}

export const MARKET_ASSETS: AssetChartConfig[] = [
  {
    ticker: 'BTC',
    name: 'Bitcoin',
    pairLabel: 'Bitcoin (BTC/IDR) Price Today',
    icon: '/assets/pluang/btc_v1.svg',
    href: 'https://pluang.com/en/asset/crypto/BTC/10000',
    series: {
      '24H': {
        price: 'Rp1,184,891,780',
        change: '+Rp32,140,810 (+2.79%)',
        positive: true,
        points: [1152, 1150, 1147, 1154, 1161, 1158, 1164, 1168, 1165, 1172, 1170, 1177, 1181, 1178, 1184, 1185],
        labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
      },
      '1W': {
        price: 'Rp1,184,891,780',
        change: '+Rp78,420,000 (+7.09%)',
        positive: true,
        points: [1106, 1114, 1110, 1125, 1134, 1129, 1146, 1155, 1150, 1164, 1169, 1174, 1181, 1185],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
      '1M': {
        price: 'Rp1,184,891,780',
        change: '+Rp124,600,000 (+11.75%)',
        positive: true,
        points: [1060, 1072, 1065, 1084, 1098, 1090, 1118, 1132, 1124, 1148, 1161, 1172, 1185],
        labels: ['W1', 'W2', 'W3', 'W4'],
      },
      '3M': {
        price: 'Rp1,184,891,780',
        change: '+Rp189,300,000 (+19.01%)',
        positive: true,
        points: [995, 1012, 1004, 1030, 1055, 1042, 1078, 1105, 1128, 1140, 1162, 1185],
        labels: ['Sep', 'Oct', 'Nov', 'Dec'],
      },
      'YTD': {
        price: 'Rp1,184,891,780',
        change: '+Rp312,400,000 (+35.81%)',
        positive: true,
        points: [872, 898, 920, 912, 954, 988, 1010, 1045, 1072, 1118, 1150, 1185],
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      },
      '1Y': {
        price: 'Rp1,184,891,780',
        change: '+Rp420,100,000 (+54.93%)',
        positive: true,
        points: [765, 810, 845, 890, 875, 930, 968, 1015, 1060, 1102, 1145, 1185],
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      },
      '5Y': {
        price: 'Rp1,184,891,780',
        change: '+Rp894,500,000 (+308.02%)',
        positive: true,
        points: [290, 410, 560, 420, 380, 470, 620, 740, 890, 1020, 1110, 1185],
        labels: ['2022', '2023', '2024', '2025', '2026'],
      },
    },
  },
  {
    ticker: 'NVDA',
    name: 'Nvidia Corp',
    pairLabel: 'Nvidia Corp (NVDA/USD) Price Today',
    icon: '/assets/pluang/nvda.svg',
    href: 'https://pluang.com/en/explore/us-market/stocks',
    series: {
      '24H': {
        price: '$142.86',
        change: '+$3.42 (+2.45%)',
        positive: true,
        points: [139.4, 139.8, 139.2, 140.1, 140.7, 140.5, 141.3, 141.9, 141.6, 142.2, 142.5, 142.86],
        labels: ['09:30', '11:00', '12:30', '14:00', '15:30', '16:00'],
      },
      '1W': {
        price: '$142.86',
        change: '+$6.18 (+4.52%)',
        positive: true,
        points: [136.7, 137.4, 138.1, 137.9, 139.5, 140.2, 141.1, 142.86],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      },
      '1M': {
        price: '$142.86',
        change: '+$11.90 (+9.09%)',
        positive: true,
        points: [131.0, 132.4, 134.1, 133.2, 135.8, 137.4, 139.0, 140.5, 142.86],
        labels: ['W1', 'W2', 'W3', 'W4'],
      },
      '3M': {
        price: '$142.86',
        change: '+$19.44 (+15.75%)',
        positive: true,
        points: [123.4, 125.9, 128.2, 127.0, 131.5, 134.8, 138.2, 140.9, 142.86],
        labels: ['Sep', 'Oct', 'Nov', 'Dec'],
      },
      'YTD': {
        price: '$142.86',
        change: '+$34.10 (+31.35%)',
        positive: true,
        points: [108.8, 113.2, 118.4, 121.0, 126.5, 131.4, 137.0, 142.86],
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      },
      '1Y': {
        price: '$142.86',
        change: '+$52.60 (+58.28%)',
        positive: true,
        points: [90.2, 96.5, 103.0, 111.4, 118.2, 124.8, 131.0, 137.6, 142.86],
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      },
      '5Y': {
        price: '$142.86',
        change: '+$128.10 (+867.89%)',
        positive: true,
        points: [14.7, 22.4, 38.0, 54.2, 79.0, 108.5, 127.4, 142.86],
        labels: ['2022', '2023', '2024', '2025', '2026'],
      },
    },
  },
  {
    ticker: 'BBCA',
    name: 'Bank Central Asia',
    pairLabel: 'Bank Central Asia (BBCA/IDR) Price Today',
    icon: '/assets/pluang/bbca.svg',
    href: 'https://pluang.com/en/produk/saham-indonesia',
    series: {
      '24H': {
        price: 'Rp10,275',
        change: '+Rp125 (+1.23%)',
        positive: true,
        points: [10150, 10150, 10175, 10175, 10200, 10225, 10200, 10250, 10250, 10275],
        labels: ['09:00', '10:30', '12:00', '14:00', '15:30', '16:00'],
      },
      '1W': {
        price: 'Rp10,275',
        change: '+Rp250 (+2.49%)',
        positive: true,
        points: [10025, 10075, 10100, 10150, 10175, 10225, 10275],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      },
      '1M': {
        price: 'Rp10,275',
        change: '+Rp450 (+4.58%)',
        positive: true,
        points: [9825, 9875, 9950, 10000, 10075, 10150, 10225, 10275],
        labels: ['W1', 'W2', 'W3', 'W4'],
      },
      '3M': {
        price: 'Rp10,275',
        change: '+Rp625 (+6.48%)',
        positive: true,
        points: [9650, 9725, 9800, 9875, 9950, 10050, 10175, 10275],
        labels: ['Sep', 'Oct', 'Nov', 'Dec'],
      },
      'YTD': {
        price: 'Rp10,275',
        change: '+Rp1,025 (+11.08%)',
        positive: true,
        points: [9250, 9400, 9525, 9675, 9825, 10025, 10150, 10275],
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      },
      '1Y': {
        price: 'Rp10,275',
        change: '+Rp1,275 (+14.17%)',
        positive: true,
        points: [9000, 9200, 9375, 9550, 9725, 9900, 10100, 10275],
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      },
      '5Y': {
        price: 'Rp10,275',
        change: '+Rp3,650 (+55.09%)',
        positive: true,
        points: [6625, 7200, 7950, 8600, 9350, 9850, 10275],
        labels: ['2022', '2023', '2024', '2025', '2026'],
      },
    },
  },
  {
    ticker: 'GOLD',
    name: 'Digital Gold',
    pairLabel: 'Pluang Gold (XAU/IDR per gram) Price Today',
    icon: '/assets/pluang/assetGold.webp',
    href: 'https://pluang.com/en/produk/pluang-emas',
    series: {
      '24H': {
        price: 'Rp1,518,400',
        change: '+Rp14,200 (+0.94%)',
        positive: true,
        points: [1504, 1505, 1507, 1508, 1510, 1512, 1511, 1514, 1516, 1518.4],
        labels: ['00:00', '06:00', '12:00', '18:00', '23:59'],
      },
      '1W': {
        price: 'Rp1,518,400',
        change: '+Rp28,900 (+1.94%)',
        positive: true,
        points: [1489, 1493, 1498, 1502, 1507, 1513, 1518.4],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
      '1M': {
        price: 'Rp1,518,400',
        change: '+Rp62,100 (+4.26%)',
        positive: true,
        points: [1456, 1468, 1475, 1486, 1495, 1504, 1512, 1518.4],
        labels: ['W1', 'W2', 'W3', 'W4'],
      },
      '3M': {
        price: 'Rp1,518,400',
        change: '+Rp112,400 (+8.00%)',
        positive: true,
        points: [1406, 1422, 1440, 1458, 1474, 1490, 1506, 1518.4],
        labels: ['Sep', 'Oct', 'Nov', 'Dec'],
      },
      'YTD': {
        price: 'Rp1,518,400',
        change: '+Rp278,400 (+22.45%)',
        positive: true,
        points: [1240, 1280, 1320, 1358, 1405, 1448, 1486, 1518.4],
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      },
      '1Y': {
        price: 'Rp1,518,400',
        change: '+Rp338,400 (+28.68%)',
        positive: true,
        points: [1180, 1225, 1270, 1315, 1365, 1420, 1472, 1518.4],
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      },
      '5Y': {
        price: 'Rp1,518,400',
        change: '+Rp648,400 (+74.53%)',
        positive: true,
        points: [870, 940, 1020, 1130, 1265, 1390, 1518.4],
        labels: ['2022', '2023', '2024', '2025', '2026'],
      },
    },
  },
];

export interface JourneyFeature {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  metricBadge: string;
}

export const JOURNEY_FEATURES: JourneyFeature[] = [
  {
    id: 'aura-ai',
    title: 'Aura AI',
    description: 'Save analysis time with AI-powered market insights',
    href: 'https://pluang.com/en/fitur/aura-ai',
    image: '/assets/pluang/investmentStep1.webp',
    metricBadge: 'AI Market Summary',
  },
  {
    id: 'advanced-order',
    title: 'Advanced Order',
    description: 'Set your trading strategy with Limit Order, Stop Loss, and more',
    href: 'https://pluang.com/en/fitur/fitur-pro',
    image: '/assets/pluang/investmentStep1.webp',
    metricBadge: 'Limit • Stop • OCO',
  },
  {
    id: 'leverage',
    title: 'Leverage',
    description: 'Increase your buying power up to 25x to take larger market positions',
    href: 'https://pluang.com/en/fitur/leverage',
    image: '/assets/pluang/investmentStep1.webp',
    metricBadge: 'Up to 25x Leverage',
  },
  {
    id: 'signals',
    title: 'Signals',
    description: 'Spot potential opportunities faster with expert-backed market signals',
    href: 'https://pluang.com/akademi/blog/expert-signals',
    image: '/assets/pluang/investmentStep1.webp',
    metricBadge: 'Wall Street Top Picks',
  },
  {
    id: '24h-market',
    title: '24-Hour Market',
    description: 'Trade US stocks beyond market hours, whenever opportunities arise',
    href: 'https://pluang.com/en/fitur/24-hour-market',
    image: '/assets/pluang/investmentStep1.webp',
    metricBadge: '24/5 Extended Trading',
  },
];

export const ANYTIME_CARDS = [
  {
    eyebrow: 'MOBILE APP',
    description: 'Stay connected and manage your portfolio wherever you are',
    image: '/assets/pluang/anyTimeCard2.webp',
    href: 'https://go.onelink.me/jTjO/PluangxWeb',
    featured: true,
  },
  {
    eyebrow: 'WEB TRADING',
    description: 'Trade with precision using TradingView-powered analysis tools',
    image: '/assets/pluang/anyTimeCard1.webp',
    href: 'https://trade.pluang.com/login',
    featured: false,
  },
  {
    eyebrow: 'AGENTIC TRADING',
    description: 'Let AI surface opportunities and simplify your investing decisions',
    image: '/assets/pluang/anyTimeCard3.webp',
    href: 'https://pluang.com/en/fitur/agentic-trading',
    featured: false,
  },
];

export const PLUANG_PLUS_BENEFITS = [
  'Priority Service Line and RM',
  'Lower fees',
  'Higher yield rates 3.38% p.a.',
  'Exclusive expert signals and market insights',
];

export const SAFETY_PILLARS = [
  {
    title: 'Licensed and supervised in Indonesia',
    description:
      'Pluang is a trusted trading and investment app. Pluang group companies are licensed and supervised by OJK, Bappebti, and/or Bank Indonesia in providing certain products and services.',
  },
  {
    title: 'ISO-certified security',
    description:
      'Pluang is SNI ISO/IEC 27001 certified for its Information Security Management System (ISMS), reflecting internationally recognized information security standards.',
  },
  {
    title: 'Asset protection',
    description:
      "Your money and assets are kept with licensed custodians and clearing institutions, separate from Pluang's own funds.",
  },
];

export const LATEST_UPDATES = [
  {
    title: "Indonesia's First Agentic Trading Platform",
    description:
      'Connect Claude, ChatGPT, or any AI to your Pluang account. Analyze, research, backtest, and trade. All within your control.',
    cta: 'Get Early Access',
    image: '/assets/pluang/pluangAgentic.webp',
    href: 'https://pluang.com/en/fitur/agentic-trading',
  },
  {
    title: 'NEW! Indonesian Stocks are Available',
    description:
      'Access 950+ Indonesian Stocks on Pluang. Start investing in BBCA, BBRI, GOTO, and other local stocks!',
    cta: 'Trade now',
    image: '/assets/pluang/indoDiscover.webp',
    href: 'https://pluang.com/en/produk/saham-indonesia',
  },
  {
    title: 'Crypto Futures Are Available',
    description: 'Safe & licensed! #BukaPluang to maximize trading with 25x Leverage now.',
    cta: 'Trade now',
    image: '/assets/pluang/cryptoAvailDiscover.webp',
    href: 'https://pluang.com/en/produk/futures-kripto',
  },
  {
    title: "Indonesia’s First Options Trading is Here",
    description:
      'Now available on the Pluang app! Maximize every opportunity whether the market goes up or down.',
    cta: 'Trade now',
    image: '/assets/pluang/stockOptionDiscover.webp',
    href: 'https://pluang.com/produk/options-trading',
  },
  {
    title: 'Get up to 3.38% p.a., try USD Yield now!',
    description:
      'NEW in Pluang: A complete investment package hassle-free! Top up USD now, earn competitive yield without minimum deposit & lock-in period.',
    cta: 'Read more',
    image: '/assets/pluang/yieldExpDiscover.webp',
    href: 'https://pluang.com/en/blog/news-analysis/usd-yield-hadir-di-pluang',
  },
  {
    title: 'Explore Analyst Top Picks',
    description:
      'Discover undervalued stocks with recommendations from Wall Street’s leading investment banks.',
    cta: 'Read more',
    image: '/assets/pluang/exploreDiscover.webp',
    href: 'https://pluang.com/en/blog/resource/fitur-analyst-top-picks-pluang',
  },
  {
    title: 'Double your gains with Leverage',
    description: 'Maximize your returns by purchase 2X US Stocks with no additional capital.',
    cta: 'Read more',
    image: '/assets/pluang/leverageDiscover.webp',
    href: 'https://pluang.com/en/blog/academy/leverage-101',
  },
  {
    title: 'Invest in 650+ real fractional US Stocks',
    description:
      'Invest in the world’s greatest brand and achieve the highest potential return. Non-leveraged stocks in Pluang is 100% real, with direct ownership.',
    cta: 'Read more',
    image: '/assets/pluang/usStockDiscover.webp',
    href: 'https://pluang.com/en/blog/resource/500-saham-as-di-pluang',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "\"Wow, the interface is really easy to understand! The app's journey is also very simple. Highly recommended for those who want to start investing.\"",
    author: 'Luki',
  },
  {
    quote:
      "\"Pluang app is so cool, easy to use, reliable, and the service is great! It's truly the best app for investing in gold or for saving!\"",
    author: 'Adeline',
  },
  {
    quote:
      "\"Pluang is the best investment app I've tried so far, and its service is top-notch. You can invest in many US Stocks and Crypto. Highly recommended for traders! 👍👍\"",
    author: 'Felix',
  },
  {
    quote:
      "\"The best app for investing in US Stocks. It's super easy to use! From beginners to advanced users, everyone can use this app. The order process is also straightforward and without any issues. I highly recommend using Pluang for trading US Stocks.\"",
    author: 'Michael',
  },
  {
    quote:
      "\"Great app, I've tried it. It's easy to use, even for someone like me who's just a beginner.\"",
    author: 'Andre',
  },
];

export const AWARD_LOGOS = [
  '/assets/pluang/awardMedia1.webp',
  '/assets/pluang/awardMedia2.webp',
  '/assets/pluang/awardMedia3.webp',
  '/assets/pluang/awardMedia4.webp',
  '/assets/pluang/awardMedia5.webp',
  '/assets/pluang/awardMedia6.webp',
  '/assets/pluang/awardMedia7.webp',
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Invest',
    links: [
      { label: 'ID Stocks', href: 'https://pluang.com/en/explore/indo-market/stocks' },
      { label: 'US Stocks', href: 'https://pluang.com/en/explore/us-market/stocks' },
      { label: 'Options', href: 'https://pluang.com/en/produk/options-trading' },
      { label: 'Crypto', href: 'https://pluang.com/en/explore/crypto/spot' },
      { label: 'Crypto Futures', href: 'https://pluang.com/en/explore/crypto/futures' },
      { label: 'Gold', href: 'https://pluang.com/en/explore/metals-plus/gold' },
      { label: 'Mutual Funds', href: 'https://pluang.com/en/explore/indo-market/funds' },
      { label: 'Commodities', href: 'https://pluang.com/en/produk/komoditas' },
    ],
  },
  {
    heading: 'Save & Spend',
    links: [
      { label: 'USD Yield', href: 'https://pluang.com/en/fitur/usd-yield' },
      { label: 'Staking', href: 'https://pluang.com/en/fitur/staking' },
      { label: 'IDR Reward', href: 'https://pluang.com/en/fitur/idr-reward' },
      { label: 'USDT Earn', href: 'https://pluang.com/en/fitur/usdt-earn' },
      { label: 'QRIS Pay', href: '#invest-beyond' },
    ],
  },
  {
    heading: 'Features',
    links: [
      { label: 'Pro Features', href: 'https://pluang.com/en/fitur/fitur-pro' },
      { label: 'Pluang Web Trading', href: 'https://pluang.com/en/fitur/pluang-web-trading' },
      { label: 'Leverage', href: 'https://pluang.com/en/fitur/leverage' },
      { label: 'Aura AI', href: 'https://pluang.com/en/fitur/aura-ai' },
      { label: '24-Hour Market', href: 'https://pluang.com/en/fitur/24-hour-market' },
      { label: 'Auto Invest', href: 'https://pluang.com/en/fitur/recurring' },
      { label: 'Pockets', href: 'https://pluang.com/en/fitur/pocket' },
      { label: 'Agentic Trading', href: 'https://pluang.com/en/fitur/agentic-trading' },
    ],
  },
  {
    heading: 'Fees',
    links: [
      { label: 'US Stocks', href: 'https://pluang.com/en/biaya/us-stocks' },
      { label: 'Options', href: 'https://pluang.com/en/biaya/options' },
      { label: 'Crypto', href: 'https://pluang.com/en/biaya/crypto' },
      { label: 'Crypto Futures', href: 'https://pluang.com/en/biaya/crypto-futures' },
      { label: 'ID Stocks', href: 'https://pluang.com/en/biaya/id-stocks' },
      { label: 'Mutual Funds', href: 'https://pluang.com/en/biaya/mutual-funds' },
      { label: 'Gold', href: 'https://pluang.com/en/biaya/gold' },
      { label: 'Other Fees', href: 'https://pluang.com/en/biaya/biaya-lainnya' },
    ],
  },
  {
    heading: 'Academy',
    links: [
      { label: 'Blog', href: 'https://pluang.com/akademi/blog' },
      { label: 'News', href: 'https://pluang.com/akademi/berita-analisis' },
      { label: 'Learn', href: 'https://pluang.com/akademi/pelajari' },
      { label: 'Glossary', href: 'https://pluang.com/akademi/kamus' },
      { label: 'News Feed', href: 'https://pluang.com/en/news-feed' },
    ],
  },
  {
    heading: 'Tools',
    links: [
      { label: 'All Tools', href: 'https://pluang.com/en/tools' },
      { label: 'Currency Converter', href: 'https://pluang.com/en/tools/currency-converter' },
      { label: 'Crypto Converter', href: 'https://pluang.com/en/tools/crypto-converter' },
      { label: 'Gold Calculator', href: 'https://pluang.com/en/tools/kalkulator-emas' },
      { label: 'Silver Calculator', href: 'https://pluang.com/en/tools/kalkulator-perak' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: 'https://pluang.com/en/help' },
      { label: 'FAQ Pluang', href: 'https://pluang.com/en/faq' },
      { label: 'FAQ Pluang Plus', href: 'https://pluang.com/en/pluang-plus/faq' },
      { label: 'Contact', href: 'https://pluang.com/en/hubungi-pluang' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'About Us', href: 'https://pluang.com/en/tentang-pluang' },
      { label: 'Career', href: 'https://pluang.com/en/career' },
      { label: 'Promo & Referral', href: 'https://pluang.com/en/promo-referral/promo' },
      { label: 'Impact Report', href: 'https://pluang.com/en/reports/impact-report' },
      { label: 'Compare Assets', href: 'https://pluang.com/en/compare' },
      { label: 'Pluang Press Kit', href: 'https://bit.ly/pluangpresskit' },
    ],
  },
];
