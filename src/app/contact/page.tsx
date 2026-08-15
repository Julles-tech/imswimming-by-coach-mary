import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon, TiktokIcon } from "@/components/icons/social-icons";
import { ContactForm } from "@/components/forms/contact-form";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Booking",
  description:
    "Message me on WhatsApp or send a booking request and I'll personally get back to you about swim lessons in Oud Metha, Dubai.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">Contact &amp; booking</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Let&apos;s find your swimmer&apos;s next class.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              WhatsApp is the fastest way to reach me — most families hear back
              from me the same day with a class recommendation and a quote. Prefer
              to write it all out first? Use the form below and I&apos;ll reply by
              email or phone.
            </p>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg" className="mt-8">
              <MessageCircle className="h-5 w-5" />
              Message me now
            </Button>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">
              Send me a booking request
            </h2>
            <p className="mt-2 text-sm text-ink-900/70 dark:text-aqua-100/70">
              Fields marked are required — I&apos;ll only use this to reach you
              about your class.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-[var(--radius-lg)] border border-border-subtle p-7">
              <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                Get in touch directly
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-ink-900/80 dark:text-aqua-100/80">
                    {siteConfig.location.full}
                    <br />
                    <span className="text-ink-900/55 dark:text-aqua-100/55">
                      {siteConfig.location.serviceNote}
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`tel:${siteConfig.contact.phoneE164}`}
                    className="text-ink-900/80 hover:underline dark:text-aqua-100/80"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-ink-900/80 hover:underline dark:text-aqua-100/80"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IMswimming on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-aqua-100 text-navy-800 transition-colors hover:bg-aqua-400 hover:text-navy-950 dark:bg-navy-800 dark:text-aqua-200"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.contact.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IMswimming on TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-aqua-100 text-navy-800 transition-colors hover:bg-aqua-400 hover:text-navy-950 dark:bg-navy-800 dark:text-aqua-200"
                >
                  <TiktokIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-subtle p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy-900 dark:text-white">
                <Clock className="h-5 w-5 text-blue-500 dark:text-aqua-300" />
                Hours
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-900/80 dark:text-aqua-100/80">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle">
              <iframe
                title="IMswimming location map — Oud Metha, Dubai"
                src="https://www.google.com/maps?q=Oud+Metha,+Dubai,+UAE&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
