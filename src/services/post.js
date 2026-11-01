const API_URL = "https://api.oluwasetemi.dev";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

// Adjust the endpoint to the API documentation.
export async function getPosts() {
  const data = await request("/posts");

  return Array.isArray(data) ? data : data.data;
}

export async function getPost(id) {
  return request(`/posts/${id}`);
}

export async function createPost(post) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify({
      title: post.title,
      content: post.content,
    }),
  });
}
