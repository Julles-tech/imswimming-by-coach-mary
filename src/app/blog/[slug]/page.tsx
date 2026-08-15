import type { Metadata } from "next";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-data";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const message = `Hi Coach Mary! I just read your post "${post.title}" and had a question.`;
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: siteConfig.founder.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-3xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">{post.category}</Eyebrow>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-aqua-100/75">
              <span>{siteConfig.founder.name}</span>
              <span aria-hidden>&middot;</span>
              <span>{formatDate(post.publishedAt)}</span>
              <span aria-hidden>&middot;</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <Section tone="surface" className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink-900/85 dark:text-aqua-100/85">
            {post.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <div className="mt-10 space-y-10">
            {post.sections.map((section, i) => (
              <Reveal key={section.heading} delay={Math.min(i * 0.05, 0.2)}>
                <h2 className="font-display text-xl font-extrabold text-navy-900 dark:text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
                  {section.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 space-y-4 text-lg leading-relaxed text-ink-900/85 dark:text-aqua-100/85">
            {post.closing.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-10 rounded-[var(--radius-lg)] bg-aqua-100 p-7 dark:bg-navy-800">
            <p className="font-display text-lg font-bold text-navy-900 dark:text-white">
              Want to talk this through?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
              Message me on WhatsApp — I read and reply to every message myself.
            </p>
            <Button href={whatsappLink(message)} variant="whatsapp" size="md" className="mt-5">
              <MessageCircle className="h-4 w-4" />
              Message me on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </Section>

      <Section tone="navy" className="py-16 sm:py-20">
        <Container>
          <Reveal className="mb-8 max-w-2xl">
            <Eyebrow className="text-aqua-300">More from the blog</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              A couple more posts you might like.
            </h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <Reveal key={p.slug} as="li" className="list-none">
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-white/15 p-5 transition-colors hover:bg-white/10"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-aqua-300">
                      {p.category}
                    </p>
                    <p className="mt-2 font-display font-bold text-white">{p.title}</p>
                  </div>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-aqua-200">
                    Read the post
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
