const API_URL = "https://api.oluwasetemi.dev";

export interface Post {
  id: string | number;
  title: string;
  excerpt?: string;
  content?: string;
  author?: string;
  createdAt?: string;
}

export interface CreatePostInput {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  createdAt: string;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> | undefined),
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

// Adjust the endpoint to the API documentation.
export async function getPosts(): Promise<Post[]> {
  const data = await request<Post[] | { data: Post[] }>("/posts");

  return Array.isArray(data) ? data : data.data;
}

export async function getPost(id: string): Promise<Post> {
  return request<Post>(`/posts/${id}`);
}

export async function createPost(post: CreatePostInput): Promise<Post> {
  return request<Post>("/posts", {
    method: "POST",
    body: JSON.stringify({
      title: post.title,
      content: post.content,
    }),
  });
}
