import { getCollection, type CollectionEntry } from 'astro:content';
import retiredPostIds from '../data/retired-posts.json';

export type BlogPost = CollectionEntry<'blog'>;

const dateParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
});
const clockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function formatDateISO(date: Date): string {
  const parts = dateParts.formatToParts(date);
  const get = (type: string) => parts.find(part => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function formatDateCN(date: Date): string {
  const [y, m, d] = formatDateISO(date).split('-');
  return `${y} 年 ${Number(m)} 月 ${Number(d)} 日`;
}

export function getPublicationDate(post: BlogPost): Date {
  // Legacy date-only entries use the start of their Beijing calendar day for sorting only.
  return post.data.publishedAt ?? new Date(`${formatDateISO(post.data.pubDate)}T00:00:00+08:00`);
}

export function formatPublicationClock(post: BlogPost): string {
  return post.data.publishedAt ? clockFormatter.format(post.data.publishedAt) : '';
}

export function formatPublicationDate(post: BlogPost): string {
  const clock = formatPublicationClock(post);
  return `${formatDateISO(post.data.pubDate)}${clock ? ' ' + clock : ''}`;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ id, data }) => !data.draft && !retiredPostIds.includes(id));
  return posts.sort(
    (a, b) => getPublicationDate(b).valueOf() - getPublicationDate(a).valueOf() || a.id.localeCompare(b.id),
  );
}

// Only previously published demo pages have a public retirement notice. Unpublished drafts remain private to the build.
export async function getRetiredPosts(): Promise<BlogPost[]> {
  return getCollection('blog', ({ id, data }) => !data.draft && retiredPostIds.includes(id));
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '1 分钟阅读';
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-\[\]()]/g, ' ');
  const chineseChars = (cleaned.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = cleaned
    .replace(/[\u4e00-\u9fa5]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(chineseChars / 320 + englishWords / 200));
  return `${minutes} 分钟阅读`;
}

export function getTagCounts(posts: BlogPost[]): Array<{ tag: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
}

export const COLUMN_PREVIEW_LIMIT = 3;

export const COLUMN_FAMILIES = [
  { slug: 'tech-tools', title: '技术与工具', en: 'TECH & TOOLS' },
  { slug: 'life-interests', title: '生活与兴趣', en: 'LIFE & INTERESTS' },
  { slug: 'finance-wealth', title: '金融与财富', en: 'FINANCE & WEALTH' },
  { slug: 'learning-growth', title: '学习与成长', en: 'LEARNING & GROWTH' },
] as const;

export const COLUMNS = [
  { slug: 'ai', family: 'tech-tools', title: 'AI 科技早报', en: 'AI Briefing', description: '每日双语 AI 动态、图解和一手来源。' },
  { slug: 'network', family: 'tech-tools', title: '网络与 VPS', en: 'Network & VPS', description: '服务器、线路、协议、部署与故障排查知识库。' },
  { slug: 'technology', family: 'tech-tools', title: '软件与工具', en: 'Software & Tools', description: '软件工程、网站、开发工具与效率实践。' },
  { slug: 'life', family: 'life-interests', title: '日常与手作', en: 'Daily Life & Craft', description: '日常生活、手作、设计灵感与生活体验。' },
  { slug: 'games', family: 'life-interests', title: '游戏', en: 'Games', description: '游戏体验、攻略、评测与游戏设备。' },
  { slug: 'travel', family: 'life-interests', title: '旅行', en: 'Travel', description: '游记、路线、旅行攻略和地方观察。' },
  { slug: 'notes', family: 'life-interests', title: '随笔与写作', en: 'Notes & Writing', description: '长期思考、写作方法与零散记录。' },
  { slug: 'finance', family: 'finance-wealth', title: '金融知识', en: 'Finance', description: '金融概念、银行业务、风险管理与基础知识。' },
  { slug: 'personal-finance', family: 'finance-wealth', title: '个人理财', en: 'Personal Finance', description: '储蓄、预算、资产配置与理财方法。' },
  { slug: 'investing', family: 'finance-wealth', title: '投资与市场', en: 'Investing & Markets', description: '市场观察、投资原理、风险与长期财富思考。' },
  { slug: 'learning', family: 'learning-growth', title: '学习与成长', en: 'Learning', description: '学习笔记、语言与长期成长记录。' },
] as const;

export type Column = typeof COLUMNS[number];

export function getColumn(post: BlogPost): Column {
  const specified = COLUMNS.find((item) => item.slug === post.data.category);
  if (specified) return specified;
  const tags = post.data.tags.map((tag) => tag.toLowerCase());
  const has = (...choices: string[]) => choices.some((tag) => tags.includes(tag.toLowerCase()));
  const slug = has('ai 早报', 'ai日报', 'ai briefing') || post.id.startsWith('ai-briefing-') ? 'ai'
    : has('vps', '网络', '服务器', '运维') ? 'network'
    : has('学习', '雅思', '英语', '留学', '教育') ? 'learning'
    : has('游戏', '游戏攻略', '游戏评测', 'gaming', 'games') ? 'games'
    : has('旅行', '旅游', '游记', 'travel') ? 'travel'
    : has('投资', '市场', '股票', '基金', 'investing') ? 'investing'
    : has('理财', '个人理财', '财富', '预算', '储蓄') ? 'personal-finance'
    : has('金融', '银行', '风控', '金融知识', 'finance') ? 'finance'
    : has('生活', '日常', '手作', '皮具', '设计灵感') ? 'life'
    : has('随笔', '写作') ? 'notes'
    : has('ai', '技术', '编程', '工具', '软件工程', 'astro', 'github pages') ? 'technology'
    : 'notes';
  return COLUMNS.find((item) => item.slug === slug)!;
}

export function getColumnGroups(posts: BlogPost[]) {
  return COLUMNS.map((column) => ({
    column,
    posts: posts.filter((post) => getColumn(post).slug === column.slug),
  })).filter((group) => group.posts.length > 0);
}

/** Only published article groups are discoverable; empty categories are reserved. */
export function getColumnFamilies(posts: BlogPost[]) {
  const groups = getColumnGroups(posts);
  return COLUMN_FAMILIES.map(family => ({
    family,
    groups: groups.filter(group => group.column.family === family.slug),
  })).filter(family => family.groups.length > 0);
}

export const LEVEL_LABELS = {
  beginner: '入门',
  intermediate: '进阶',
  advanced: '高级',
} as const;

export const SOURCE_TYPE_LABELS = {
  tested: '已实测',
  'official-docs': '官方文档整理',
  conceptual: '概念示意',
  mixed: '实测 / 知识库整理',
} as const;

export function getSeriesPosts(posts: BlogPost[], seriesName: string): BlogPost[] {
  return posts
    .filter((post) => post.data.series === seriesName)
    .sort((a, b) => {
      const orderA = a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return getPublicationDate(a).valueOf() - getPublicationDate(b).valueOf() || a.id.localeCompare(b.id);
    });
}

export interface MonthGroup {
  key: string;
  year: string;
  month: number;
  label: string;
  posts: BlogPost[];
}

export function getMonthGroups(posts: BlogPost[]): MonthGroup[] {
  const map = new Map<string, MonthGroup>();
  for (const post of posts) {
    const iso = formatDateISO(post.data.pubDate);
    const [year, monthStr] = iso.split('-');
    const key = `${year}-${monthStr}`;
    const existing = map.get(key);
    if (existing) {
      existing.posts.push(post);
    } else {
      const month = Number(monthStr);
      map.set(key, {
        key,
        year,
        month,
        label: `${year} 年 ${month} 月`,
        posts: [post],
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key));
}
