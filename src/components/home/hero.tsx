"use client";

import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Sparkles as SparklesIcon, Star } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/ui/wave-divider";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

const HeroScene = dynamic(() => import("./hero-scene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync initial value from a browser-only API after mount
    setReduced(mq.matches);
    const listener = () => setReduced(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);
  return reduced;
}

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-900 pt-20">
      <div className="absolute inset-0">
        {reducedMotion ? (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,_#ffc600_0%,_#ef3f6c_22%,_#00aeef_48%,_#003568_75%,_#001d3d_100%)]" />
        ) : (
          <HeroScene />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-transparent to-navy-950/30" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-orange-500/35 via-sun-400/10 to-transparent"
      />
      <div
        aria-hidden
        className="absolute -top-32 right-0 h-[32rem] w-[32rem] rounded-full bg-orange-500/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute top-16 right-1/4 h-56 w-56 rounded-full bg-sun-400/35 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-10 left-1/4 h-64 w-64 rounded-full bg-sun-400/20 blur-3xl"
      />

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
            Swim lessons Dubai families{" "}
            <span className="text-aqua-300">actually trust.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-xl leading-relaxed text-aqua-100/90 sm:text-2xl"
          >
            From a baby&apos;s first splash to adult beginners finding their confidence —
            Coach Mary brings 17 years of certified, safety-first coaching to your pool
            in Oud Metha, or your own building, anywhere in Dubai.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg" className="text-lg">
              <MessageCircle className="h-5 w-5" />
              WhatsApp Coach Mary
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="border-white/70 text-lg text-white hover:bg-white hover:text-navy-950"
            >
              Explore Classes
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
              17 years teaching all ages
            </span>
            <span className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-aqua-300" />
              Home-pool lessons across Dubai
            </span>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <WaveDivider color="var(--surface)" />
      </div>
    </section>
  );
}
