"use server";

import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Post } from "@/lib/posts";
import type { PageSlug } from "@/lib/pages";

const postsPath = path.join(process.cwd(), "content", "posts.json");
const pagesPath = path.join(process.cwd(), "content", "pages.json");

function computeReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

async function loadPosts(): Promise<Post[]> {
  const data = await fs.readFile(postsPath, "utf-8");
  return JSON.parse(data);
}

async function savePosts(posts: Post[]): Promise<void> {
  await fs.writeFile(postsPath, JSON.stringify(posts, null, 2), "utf-8");
}

export async function createPost(formData: FormData) {
  const slug = formData.get("slug") as string;
  const title = formData.get("title") as string;
  const date = formData.get("date") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;

  const posts = await loadPosts();
  const maxId = Math.max(...posts.map((p) => parseInt(p.id, 10)), 0);
  const id = String(maxId + 1);
  const readTime = computeReadTime(content);

  const newPost: Post = {
    id,
    slug,
    title,
    date,
    excerpt,
    content,
    readTime,
  };

  posts.unshift(newPost);
  await savePosts(posts);

  revalidatePath("/");
  revalidatePath("/archive");
  revalidatePath(`/post/${slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
  const slug = formData.get("slug") as string;
  const title = formData.get("title") as string;
  const date = formData.get("date") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;

  const posts = await loadPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) throw new Error("Post not found");

  const oldSlug = posts[index].slug;
  const readTime = computeReadTime(content);

  posts[index] = {
    ...posts[index],
    slug,
    title,
    date,
    excerpt,
    content,
    readTime,
  };

  await savePosts(posts);

  revalidatePath("/");
  revalidatePath("/archive");
  revalidatePath(`/post/${oldSlug}`);
  revalidatePath(`/post/${slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  const posts = await loadPosts();
  const post = posts.find((p) => p.id === id);
  if (!post) throw new Error("Post not found");

  const filtered = posts.filter((p) => p.id !== id);
  await savePosts(filtered);

  revalidatePath("/");
  revalidatePath("/archive");
  revalidatePath(`/post/${post.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePage(slug: PageSlug, formData: FormData) {
  const content = formData.get("content") as string;
  const data = await fs.readFile(pagesPath, "utf-8");
  const pages = JSON.parse(data) as Record<string, string>;
  pages[slug] = content;
  await fs.writeFile(pagesPath, JSON.stringify(pages, null, 2), "utf-8");

  revalidatePath(`/${slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/pages");
  redirect("/admin/pages");
}
