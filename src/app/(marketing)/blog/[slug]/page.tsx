import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { getAllPosts, getPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="container max-w-2xl py-16 md:py-24">
        <article className="prose prose-neutral max-w-none dark:prose-invert">
          <header className="not-prose mb-8">
            <time className="text-sm text-muted-foreground">
              {formatDate(post.date)}
            </time>
            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-3 text-muted-foreground">{post.description}</p>
            )}
          </header>
          <MDXRemote source={post.body} />
        </article>
      </main>
      <Footer />
    </>
  );
}
