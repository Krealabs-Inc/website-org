import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "@/lib/blog-data";

/**
 * The journal's article list (index, sections, tags, related articles):
 * date and section on the left, the title in large type with its excerpt,
 * the reading time on the right. Styles: app/(site)/blog/premium-blog.css.
 */
export function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ol className="kpb-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="kpb-row group">
            <span className="kp-label flex-wrap gap-y-1">
              <span>{post.date}</span>
              <span aria-hidden>·</span>
              <span>{post.category}</span>
            </span>
            <span className="block">
              <span className="kpb-row-title">{post.title}</span>
              <span className="kpb-row-excerpt kp-body">{post.excerpt}</span>
            </span>
            <span className="kp-caption flex items-center gap-2 lg:justify-end">
              {post.readTime}
              <ArrowUpRight className="size-5" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
