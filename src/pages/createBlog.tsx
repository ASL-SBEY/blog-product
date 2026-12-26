import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPost, type CreatePostInput } from "../services/post";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: (newPost) => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      navigate(`/blog/${newPost.id}`);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const post: CreatePostInput = {
      title,
      content,
      excerpt: content.slice(0, 150),
      author: "ASL-SBEY",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    mutation.mutate(post);
  }

  return (
    <section className="create-page">
      <span className="eyebrow">SHARE YOUR THOUGHTS</span>

      <h1>Create a story</h1>

      <p>Write something worth sharing with the world.</p>

      <form onSubmit={handleSubmit} className="blog-form">
        <label htmlFor="title">Article title</label>

        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your article a title"
          required
          maxLength={200}
        />

        <label htmlFor="content">Article content</label>

        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your story..."
          required
          rows={12}
        />

        {mutation.isError && <p className="error">{mutation.error.message}</p>}

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Publishing..." : "Publish story"}
        </button>
      </form>
    </section>
  );
}
