"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { services } from "@/lib/services-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close mobile menu on route change
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-surface/95 shadow-soft backdrop-blur border-b border-border-subtle"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/logo/imswimming-logo-mark.webp"
            alt="IMswimming by Coach Mary logo"
            width={48}
            height={48}
            priority
            className="h-11 w-11 sm:h-12 sm:w-12"
          />
          <span className="flex flex-col leading-tight">
            <span
              className={cn(
                "font-display text-lg font-extrabold tracking-tight sm:text-xl",
                solid ? "text-navy-900 dark:text-white" : "text-white"
              )}
            >
              IMswimming
            </span>
            <span
              className={cn(
                "text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs",
                solid ? "text-blue-500 dark:text-aqua-300" : "text-aqua-200"
              )}
            >
              By Coach Mary
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors",
                    solid
                      ? "text-navy-800 hover:bg-aqua-100 dark:text-aqua-100 dark:hover:bg-navy-800"
                      : "text-white hover:bg-white/15"
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full w-64 overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface p-2 shadow-lift"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-[var(--radius-sm)] px-4 py-2.5 text-sm font-medium text-ink-900 transition-colors hover:bg-aqua-100 dark:text-aqua-100 dark:hover:bg-navy-800"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors",
                  solid
                    ? "text-navy-800 hover:bg-aqua-100 dark:text-aqua-100 dark:hover:bg-navy-800"
                    : "text-white hover:bg-white/15"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="sm">
            <MessageCircle className="h-4 w-4" />
            Message Me
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
              solid
                ? "border-border-subtle text-navy-800 dark:text-aqua-100"
                : "border-white/40 text-white"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-surface lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    className="block rounded-[var(--radius-sm)] px-3 py-3 font-display text-base font-semibold text-navy-900 dark:text-aqua-100"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-3 flex flex-col gap-1 border-l border-border-subtle pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="rounded-[var(--radius-sm)] px-3 py-2 text-sm text-ink-900/80 dark:text-aqua-100/80"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <Link
                href="/contact"
                className="mt-2 rounded-[var(--radius-sm)] px-3 py-3 font-display text-base font-semibold text-navy-900 dark:text-aqua-100"
              >
                Contact
              </Link>
              <Button
                href={whatsappLink(defaultWhatsappMessage)}
                variant="whatsapp"
                className="mt-3 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Message me on WhatsApp
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
