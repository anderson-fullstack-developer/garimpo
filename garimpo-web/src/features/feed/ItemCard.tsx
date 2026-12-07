import { ArrowUpRight, Clock, ImageOff, MoreHorizontal, Send, Star, Flame } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { pt, t } from "@/i18n/pt";
import { formatMoney, relativeTime } from "@/lib/format";
import type { Highlight } from "@/lib/highlights";
import type { Item } from "@/lib/api/types";
import { cn } from "@/lib/utils";

export function HighlightBadge({
  highlight,
  className,
}: {
  highlight: Highlight;
  className?: string;
}) {
  if (!highlight) return null;
  const perfect = highlight === "PERFECT";
  const Icon = perfect ? Star : Flame;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold shadow-sm",
        perfect ? "bg-perfect text-perfect-foreground" : "bg-primary text-primary-foreground",
        className,
      )}
    >
      <Icon className="size-3" aria-hidden /> {perfect ? pt.feed.badgePerfect : pt.feed.badgeBest}
    </span>
  );
}

interface ItemActionsProps {
  item: Item;
  onSend: (item: Item) => void;
}

/** Foto do anúncio; se faltar ou falhar ao carregar, mostra um bloco neutro (sem "buraco" no card). */
function ItemPhoto({ src, alt }: { src: string | null; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
        <ImageOff className="size-6" aria-hidden />
        <span className="sr-only">{pt.misc.noPhoto}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-full bg-muted object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

/**
 * Cartão de um anúncio: foto grande, no máximo um destaque, preço em evidência e uma linha de detalhes.
 * O título aparece no idioma do usuário; o original fica no tooltip.
 */
export function ItemCard({ item, highlight, onSend }: ItemActionsProps & { highlight: Highlight }) {
  const title = item.titlePt ?? item.title;
  const when = item.postedAt
    ? t(pt.feed.postedAgo, { when: relativeTime(item.postedAt) })
    : t(pt.feed.seenAgo, { when: relativeTime(item.firstSeenAt) });
  const details = [
    item.condition ? pt.condition[item.condition] : null,
    item.sellerLogin.startsWith("#") ? null : item.sellerLogin,
  ].filter(Boolean);

  return (
    <article className="group surface flex flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-lift)]">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden
      >
        <ItemPhoto src={item.photoUrl} alt="" />
        <HighlightBadge highlight={highlight} className="absolute top-3 left-3" />
      </a>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0 space-y-1">
          <p className="truncate text-xs text-muted-foreground">{item.alertName}</p>
          <h3 className="line-clamp-2 text-sm leading-snug font-medium" title={item.title}>
            {title}
          </h3>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-semibold tracking-tight tabular-nums">
            {formatMoney(item.priceUser, item.userCurrency)}
          </span>
          {item.currency !== item.userCurrency ? (
            <span className="text-xs text-muted-foreground tabular-nums">
              {formatMoney(item.price, item.currency)}
            </span>
          ) : null}
        </div>

        <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5 text-primary" aria-hidden />
          <span>{when}</span>
          {details.map((detail) => (
            <span key={detail}>· {detail}</span>
          ))}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-1">
          <Button asChild size="sm" variant="secondary" className="flex-1">
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {pt.feed.open} <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="size-8" aria-label={pt.misc.actions}>
                <MoreHorizontal aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => onSend(item)}>
                <Send className="mr-2 size-4" aria-hidden /> {pt.feed.sendNow}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </article>
  );
}
