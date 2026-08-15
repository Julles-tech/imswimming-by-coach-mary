"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export function WhatsappFab() {
  return (
    <motion.a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message IMswimming on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40 motion-reduce:animate-none" />
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
    </motion.a>
  );
}
