import Link from "next/link";
import type { Metadata } from "next";

import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Recipes and patterns for shipping fast.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="container max-w-3xl py-16 md:py-24">
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Blog</h1>
          <p className="mt-3 text-muted-foreground">
            Recipes, patterns, and changelog for shipping fast.
          </p>
        </header>
        {posts.length === 0 ? (
          <p className="text-muted-foreground">
            No posts yet. Drop an MDX file in <code>content/blog/</code> to get
            started.
          </p>
        ) : (
          <ul className="divide-y rounded-xl border bg-background">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block p-6 transition-colors hover:bg-muted/40"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-semibold">{post.title}</h2>
                    <time className="shrink-0 text-xs text-muted-foreground">
                      {formatDate(post.date)}
                    </time>
                  </div>
                  {post.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {post.description}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
