import type { Metadata } from "next";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Notes from Coach Mary on swim lessons in Dubai — when to start, how to choose a class format, and what really helps nervous swimmers of every age.",
  path: "/blog",
});

// Rotating pink/yellow/blue badge so three category tags don't read as one
// repeated aqua label.
const CATEGORY_BADGES = [
  "bg-orange-400/25 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300",
  "bg-sun-300 text-orange-600 dark:bg-gold-500/20 dark:text-gold-400",
  "bg-aqua-100 text-blue-500 dark:bg-navy-800 dark:text-aqua-300",
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">From the pool deck</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Notes on swimming, written by me.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              The questions I get asked most often by Dubai parents and adult
              students — answered honestly, the way I&apos;d answer them poolside.
            </p>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <Section tone="surface" className="py-20 sm:py-28">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} as="li" className="list-none">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div
                    aria-hidden
                    className="h-36 w-full rounded-t-[var(--radius-lg)]"
                    style={{ background: post.coverGradient }}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${CATEGORY_BADGES[i % CATEGORY_BADGES.length]}`}
                    >
                      {post.category}
                    </span>
                    <h2 className="mt-4 font-display text-lg font-bold text-navy-900 dark:text-white">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs text-ink-900/60 dark:text-aqua-100/60">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTime}
                      </span>
                      <span className="flex items-center gap-1 font-display font-bold text-blue-500 dark:text-aqua-300">
                        Read
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-900/45 dark:text-aqua-100/45">
                      {formatDate(post.publishedAt)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <section className="bg-cream-100 py-16 dark:bg-navy-950 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              Have a question I haven&apos;t answered here yet?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Ask me directly on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
