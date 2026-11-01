import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "@tanstack/react-router";
import { useNavigate } from "react-router-dom";
import { getPost } from "../services/post";
import { ArrowLeft } from "lucide-react";

export default function BlogDetail() {
  const { id } = useParams({ from: "/blog/$id" });
  const navigate = useNavigate();

  console.log("BlogDetail component rendered with id:", id); // Debugging log

  const {
    data: post,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: () => getPost(id),
  });

  if (isLoading) {
    return <p className="loading">Loading article...</p>;
  }

  if (isError || !post) {
    return (
      <div className="error-message">
        <h2>Article not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <article className="detail-page">
      <Link className="back-button" to="/">
        <ArrowLeft size={18} />
        Go back
      </Link>

      <span className="eyebrow">STORIES / ARTICLE</span>

      <h1>{post.title}</h1>

      <div className="article-meta">
        <span>By {post.author || "InkSpace Author"}</span>
        <span>{post.createdAt || "Recently published"}</span>
      </div>

      <div className="article-content">
        {post.content?.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
