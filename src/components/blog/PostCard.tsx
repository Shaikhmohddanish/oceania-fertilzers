import Image from "next/image";
import Link from "next/link";
import { covers } from "@/content/blog-covers";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/content";

/**
 * A post in a list, its title the one link. The lead (the newest guide)
 * sets its cover large beside the words; a row keeps a small cover, so the
 * list reads as an index of guides rather than a wall of photographs.
 */
export function PostCard({ post, variant = "row" }: { post: PostMeta; variant?: "lead" | "row" }) {
  const lead = variant === "lead";
  return (
    <article className={`post-card post-card--${variant}`}>
      <div className="post-card__media" data-slot data-alt={post.coverAlt}>
        <Image src={covers[post.cover]} alt="" fill sizes={lead ? "(min-width: 60rem) 55vw, 100vw" : "8rem"} placeholder="blur" />
      </div>
      <div className="post-card__body">
        <h3 className="post-card__title">
          <Link href={`/blog/${post.slug}`} className="post-card__link">
            {post.title}
          </Link>
        </h3>
        <p className="post-card__description">{post.description}</p>
        <p className="post-card__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingMinutes} min read</span>
        </p>
      </div>
    </article>
  );
}

/** One list of posts: the newest as the lead across the top, the rest as an index beneath it. */
export function PostList({ posts, title }: { posts: PostMeta[]; title: string }) {
  return (
    <>
      <h2 className="visually-hidden">{title}</h2>
      <ul className="post-list">
        {posts.map((post, index) => (
          <li key={post.slug} className={index === 0 ? "post-list__lead" : undefined}>
            <PostCard post={post} variant={index === 0 ? "lead" : "row"} />
          </li>
        ))}
      </ul>
    </>
  );
}
