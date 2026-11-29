// ── 个性化主题配置（唯一改这里）────────────────────────────
// 修改后执行：npm run sync:theme（把 token 注入 styles/globals.css）

export const THEME = {
  // ── 品牌身份 ──
  brandName: 'Idle Breaker Guide',
  brandTagline: 'Idle Breaker tips, builds and progression guides for every platform.',
  brandIcon: '/images/site/mark-256.webp',

  // ── 底色体系（深色站：从黑到浅的 6 级表面色）──
  colorBg: '#0b0f0c',
  colorSurface: '#121814',
  colorSurfaceAlt: '#18211b',
  colorSurfaceHover: '#223026',
  colorLine: '#26352b',
  colorLineActive: '#3c5a45',

  // ── 文字灰阶 ──
  textMuted: '#a7b8aa',
  textSubtle: '#7d9182',
  textDim: '#4f6354',

  // ── 双强调色 ──
  accent: '#a3e635',
  accentHover: '#bef264',
  accentDeep: '#4d7c0f',
  accent2: '#fb923c',
  accent2Soft: 'rgba(251, 146, 60, 0.12)',
  accent2Border: 'rgba(251, 146, 60, 0.35)',

  // ── 形状 ──
  radiusCard: 'rounded-xl',
  radiusItem: 'rounded-lg',

  // ── 深海滚动背景 ──
  depthBottom: '#050806',
  depthGlow: '#a3e635',

  // ── 主题图标 ──
  heroImage: '/images/idle-breaker/hero-street.webp',
} as const
