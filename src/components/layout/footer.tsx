import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, TiktokIcon } from "@/components/icons/social-icons";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";

const exploreLinks = [
  { label: "About Coach Mary", href: "/about" },
  { label: "All Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact & Booking", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-aqua-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo/imswimming-logo-mark.webp"
                alt="IMswimming by Coach Mary logo"
                width={48}
                height={48}
                className="h-12 w-12"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-xl font-extrabold text-white">
                  IMswimming
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua-300">
                  By Coach Mary
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-aqua-100/80">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IMswimming on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-aqua-400 hover:text-navy-950"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IMswimming on TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-aqua-400 hover:text-navy-950"
              >
                <TiktokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-aqua-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-aqua-100/85 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-aqua-300">
              Programs
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-aqua-100/85 transition-colors hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-aqua-300">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-300" />
                <span className="text-aqua-100/85">
                  {siteConfig.location.full}
                  <br />
                  <span className="text-aqua-100/60">{siteConfig.location.serviceNote}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-aqua-300" />
                <a href={`tel:${siteConfig.contact.phoneE164}`} className="text-aqua-100/85 hover:text-white">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-aqua-300" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-aqua-100/85 hover:text-white">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-aqua-100/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Oud Metha, Dubai, UAE</p>
        </div>
      </div>
    </footer>
  );
}
