import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "../services/post";

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  const excerpt =
    post.excerpt ||
    post.content?.slice(0, 150) ||
    "Discover this interesting story.";

  return (
    <article className="blog-card">
      <div className="card-meta">
        <span className="category">STORIES</span>
        <span>{post.createdAt || "Recently published"}</span>
      </div>

      <h2>{post.title}</h2>

      <p>{excerpt}</p>

      <Link to={`/blog/${post.id}`} className="read-more">
        Read article
        <ArrowUpRight size={18} />
      </Link>
    </article>
  );
}
