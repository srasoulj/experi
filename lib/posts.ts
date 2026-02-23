import { promises as fs } from "fs";
import path from "path";

export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  readTime: string;
}

const contentPath = path.join(process.cwd(), "content", "posts.json");

async function loadPosts(): Promise<Post[]> {
  const data = await fs.readFile(contentPath, "utf-8");
  return JSON.parse(data);
}

export async function getPosts(): Promise<Post[]> {
  return loadPosts();
}

export async function getLatestPosts(count: number = 3): Promise<Post[]> {
  const posts = await loadPosts();
  return posts.slice(0, count);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await loadPosts();
  return posts.find((post) => post.slug === slug);
}
