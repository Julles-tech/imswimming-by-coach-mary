"use client";

import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Sparkles as SparklesIcon, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PoolBackground } from "@/components/home/pool-background";
import { WaveDivider } from "@/components/ui/wave-divider";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-900 pt-20">
      <PoolBackground />

      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_38%,rgba(0,29,61,0.55)_0%,rgba(0,29,61,0)_70%)]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-gold-500/95 px-5 py-2 font-display text-base font-bold text-navy-950 shadow-soft"
          >
            <SparklesIcon className="h-5 w-5" />
            {siteConfig.offer.headline} registration — {siteConfig.offer.priceNow} AED
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-extrabold leading-[1.08] text-white sm:text-6xl md:text-7xl"
          >
            I&apos;ll help your family{" "}
            <span className="text-aqua-300">feel safe in the water.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-xl leading-relaxed text-aqua-100/90 sm:text-2xl"
          >
            I&apos;m Coach Mary. For 17 years I&apos;ve taught swimmers of every
            age — from a baby&apos;s first splash to an adult finally learning on
            their own terms — right here in Oud Metha, or at your own building&apos;s
            pool anywhere in Dubai.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              href={whatsappLink(defaultWhatsappMessage)}
              variant="whatsapp"
              size="lg"
              className="anim-cta-pulse text-lg"
            >
              <MessageCircle className="h-5 w-5" />
              Message me on WhatsApp
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="border-white/70 text-lg text-white hover:bg-white hover:text-navy-950"
            >
              See my classes
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-medium text-aqua-100/80"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-aqua-300" />
              Certified &amp; CPR trained
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-gold-400 text-gold-400" />
              17 years teaching every age
            </span>
            <span className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-aqua-300" />
              I&apos;ll come to your pool, too
            </span>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <WaveDivider color="var(--usp-tone)" />
      </div>
    </section>
  );
}
