import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../services/post";
import BlogCard from "../Component/blogCard";
import type { Post } from "../services/post";

export default function Home() {
  const {
    data: posts = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  if (isLoading) {
    return <p className="loading">Fetching stories...</p>;
  }

  if (isError) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";

    return (
      <div className="error-message">
        <h2>Unable to load posts</h2>
        <p>{message}</p>
        <button onClick={() => refetch()}>Try again</button>
      </div>
    );
  }

  return (
    <section>
      <div className="hero">
        <span className="eyebrow">YOUR DAILY DOSE OF STORIES</span>

        <h1>
          Ideas worth <span>sharing.</span>
        </h1>

        <p>
          Explore stories, insights, and ideas from people who love to write.
        </p>
      </div>

      <div className="section-heading">
        <h2>Latest stories</h2>
        <span>{posts.length} articles</span>
      </div>

      {posts.length === 0 ? (
        <p>No posts yet. Be the first to write one!</p>
      ) : (
        <div className="blog-grid">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
