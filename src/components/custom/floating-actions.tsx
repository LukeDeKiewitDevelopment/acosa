import { useState, useEffect, useRef } from "react";
import { useWording, withWording } from "@/lib/wording-context";
import { Button } from "../ui/button";
import clsx from "clsx";
import { ArrowUp, MessageCircle } from "lucide-react";

export type FloatingActionsProps = {
  whatsappHref?: string;
  whatsappLabel?: string;
};

/* Navy rather than gold: this control sits on every page, and gold is kept
   for each section's primary action (Creative Direction Blueprint §4).
   Same Lucide icon as every other WhatsApp action on the site. On small
   screens it appears once the visitor scrolls past the hero, so it never
   sits on top of the hero's full-width buttons. */
const FloatingActionsView = ({
  whatsappHref,
  whatsappLabel,
}: FloatingActionsProps) => {
  const w = useWording();
  const [scrollY, setScrollY] = useState(0);
  const [whatsappOverFooter, setWhatsappOverFooter] = useState(false);
  const whatsappRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    /* The WhatsApp button turns white with a navy icon while its centre is
       over the (navy) footer, so it never disappears into it. */
    const onScroll = () => {
      setScrollY(window.scrollY);
      const button = whatsappRef.current?.getBoundingClientRect();
      const footer = document.querySelector("footer")?.getBoundingClientRect();
      setWhatsappOverFooter(
        Boolean(
          button && footer && button.top + button.height / 2 >= footer.top,
        ),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const showBackToTop = scrollY > 600;
  const pastHero = scrollY > 480;
  const isExternal = Boolean(whatsappHref?.startsWith("http"));

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2 md:right-6 md:bottom-6">
      <Button
        data-slot="back-to-top"
        size="icon-lg"
        variant="outline"
        disabled={!showBackToTop}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={clsx(
          "bg-card hover:bg-muted size-11 shadow-md shadow-black/10 transition-[background-color,border-color,color,opacity] duration-200 md:size-12",
          !showBackToTop && "pointer-events-none opacity-0!",
        )}
      >
        <ArrowUp className="size-5" />
        <span className="sr-only">{w.screenReader.scrollTop}</span>
      </Button>
      {whatsappHref && (
        <Button
          data-slot="floating-whatsapp"
          size="icon-lg"
          variant="secondary"
          className={clsx(
            "size-11 shadow-md shadow-black/20 transition-[background-color,color,opacity] duration-300 md:size-12",
            whatsappOverFooter && "text-navy bg-white hover:bg-white/90",
            !pastHero && "max-md:pointer-events-none max-md:opacity-0",
          )}
          asChild
        >
          <a
            ref={whatsappRef}
            href={whatsappHref}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={whatsappLabel}
            title={whatsappLabel}
            data-acosa-track="floating_whatsapp_click"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
          </a>
        </Button>
      )}
    </div>
  );
};

export const FloatingActions = withWording(FloatingActionsView);
