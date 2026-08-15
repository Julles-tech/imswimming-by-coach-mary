import { Home, MessageCircle } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-900 pt-20 text-white">
      <FloatingBubbles />
      <Container className="relative flex flex-col items-center py-24 text-center">
        <Image
          src="/logo/imswimming-logo-mark.webp"
          alt="IMswimming by Coach Mary logo"
          width={72}
          height={72}
          className="h-16 w-16"
        />
        <p className="mt-8 font-display text-7xl font-extrabold text-aqua-300 sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
          Looks like this page swam off course.
        </h1>
        <p className="mt-4 max-w-md text-aqua-100/80">
          I can&apos;t find the page you&apos;re looking for. Let&apos;s get you
          back to dry land — or straight to me on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="primary" size="md">
            <Home className="h-4 w-4" />
            Back to homepage
          </Button>
          <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="md">
            <MessageCircle className="h-4 w-4" />
            Message me
          </Button>
        </div>
      </Container>
    </section>
  );
}
