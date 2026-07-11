import { marked } from 'marked';

// 配置 marked
marked.setOptions({ gfm: true, breaks: true });

// 导入所有 .md 文件
const modules = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true });

/**
 * 极简 frontmatter 解析器 —— 不依赖 Node.js Buffer
 * 只解析 YAML 的简单 key: value / key: [item, item] 格式
 */
function parseFrontmatter(raw) {
  const data = {};
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { data, content: raw };

  const fmBlock = match[1];
  const content = raw.slice(match[0].length).trim();

  for (const line of fmBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();

    // 数组 [a, b, c]
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map(s => s.trim().replace(/^["']|["']$/g, ''));
    } else {
      // 去掉引号
      value = value.replace(/^["']|["']$/g, '');
    }

    data[key] = value;
  }

  return { data, content };
}

function estimateReadingTime(text) {
  const chineseChars = (text.match(/[一-鿿]/g) || []).length;
  const words = text.split(/\s+/).length;
  const total = chineseChars + words;
  const minutes = Math.max(1, Math.ceil(total / 300));
  return `${minutes} 分钟`;
}

/**
 * 获取所有文章
 */
export function getAllPosts() {
  const posts = [];

  for (const [path, raw] of Object.entries(modules)) {
    // 跳过模板文件
    if (path.endsWith('.template.md')) continue;

    const slug = decodeURIComponent(
      path.replace('/content/blog/', '').replace('.md', '')
    );
    const { data, content } = parseFrontmatter(raw);

    posts.push({
      slug,
      title: data.title || slug,
      date: data.date || '',
      excerpt: data.excerpt || '',
      tags: Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
      readingTime: estimateReadingTime(content),
      contentHtml: marked.parse(content),
    });
  }

  posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  return posts;
}

/**
 * 按 slug 获取单篇
 */
export function getPostBySlug(slug) {
  return getAllPosts().find((p) => p.slug === slug) || null;
}
