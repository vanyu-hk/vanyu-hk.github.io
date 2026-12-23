import { getColumn, getPublishedPosts } from '../utils/posts';

function stripMarkdownNoise(body: string): string {
  return body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[a-z0-9_-]*/gi, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, ' $1 ')
    .replace(/[#>*_~`]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function GET() {
  const posts = await getPublishedPosts();
  // Export only public, published entries. Drafts are excluded by getPublishedPosts().
  const records = posts.map((post) => {
    const column = getColumn(post);
    const searchable = [
      post.data.title,
      post.data.description,
      post.data.tags.join(' '),
      column.title,
      stripMarkdownNoise(post.body || ''),
    ]
      .join(' ')
      .normalize('NFKC')
      .toLowerCase();

    return {
      id: post.id,
      text: searchable,
    };
  });

  return new Response(JSON.stringify(records), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
