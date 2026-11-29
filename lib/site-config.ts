// ── 站点配置：唯一事实来源（Single Source of Truth）────────────────────────
// 上线前检查：node scripts/check-placeholders.mjs（构建产物扫描，必须 0 命中）

/** 站点品牌名（页头/页脚/TDK/JSON-LD publisher） */
export const SITE_NAME = 'Idle Breaker Guide'

/** 正式域名（含协议，结尾无斜杠） */
export const SITE_URL = 'https://idlebreaker-guide.wiki'

/** 双子站地址与站名（攻略站 ↔ 数据站）。留空则 [!twin] 面板只展示说明。 */
export const TWIN_SITE_URL = ''
export const TWIN_SITE_NAME = ''

/** 联系邮箱（about/privacy 页脚） */
export const CONTACT_EMAIL = 'hello@idlebreaker-guide.wiki'

/** 品牌资源路径（public/ 下） */
export const SITE_LOGO_ICON = '/images/site/mark-256.webp'
export const SITE_LOGO_MARK = '/images/site/mark-256.webp'
export const SITE_LOGO_FULL = '/images/site/mark-512.webp'
export const SITE_LOGO_TEXT = '/images/site/logo-text.webp'
export const DEFAULT_OG_IMAGE = '/images/idle-breaker/og-idle-breaker.webp'

/** 站点一句话定位（llms.txt / TDK 默认值） */
export const SITE_TAGLINE = 'Idle Breaker tips, builds and progression guides for every platform.'

/** 站点类型语义：wiki | guide | news | tool —— 影响 TDK 后缀与 JSON-LD 措辞 */
export const SITE_KIND = 'guide'

/** 单游戏目录名：data/ 与 content/ 下的游戏目录 */
export const GAME_SLUG = 'idle-breaker'

/** Google Search Console HTML 标记验证串。
 *  开通 GSC 后把 google-site-verification 的 content 值填在这里；
 *  留空时不输出任何验证标签，不会阻塞构建。 */
export const GSC_VERIFICATION = ''

/** 默认 TDK 标题（layout metadata default） */
export const DEFAULT_TITLE = `${SITE_NAME} — Tips, Builds & Progression`
