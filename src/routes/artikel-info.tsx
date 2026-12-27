import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, ExternalLink, Star } from "lucide-react";

import { PageHeader } from "@/components/page-bits";
import { CouponBox, NumberedSteps, SkulingCTA, SkulingCode } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/format";
import {
  ARTICLES,
  ARTICLE_TAGS,
  type Article,
  type ArticleBlock,
  type ArticleTag,
} from "@/lib/info-data";
import { SKULING_URL } from "@/lib/types";
import { cn } from "@/lib/utils";

type Search = { tag?: ArticleTag; baca?: string };

function isTag(value: unknown): value is ArticleTag {
  return typeof value === "string" && (ARTICLE_TAGS as readonly string[]).includes(value);
}

function makeSearch(tag: ArticleTag | null, baca: string | null): Search {
  return { ...(tag ? { tag } : {}), ...(baca ? { baca } : {}) };
}

export const Route = createFileRoute("/artikel-info")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const tag = search["tag"];
    const baca = search["baca"];
    return makeSearch(isTag(tag) ? tag : null, typeof baca === "string" && baca ? baca : null);
  },
  head: () => ({
    meta: [
      { title: "Artikel & Info SNPMB, TKA, SNBP, SNBT, Olimpiade | Sobat PTN" },
      {
        name: "description",
        content:
          "Kabar terbaru SNPMB 2027, TKA, SNBP, SNBT, dan OSN, plus review Skuling dan cara memakai kode diskon 10%.",
      },
      { property: "og:title", content: "Artikel & Info Seleksi PTN — Sobat PTN" },
      {
        property: "og:description",
        content: "Kabar dan panduan ringkas seputar SNPMB, TKA, SNBP, SNBT, dan olimpiade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArtikelInfoPage,
});

function TagBadge({ tag }: { tag: ArticleTag }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-bold",
        tag === "Review Skuling"
          ? "bg-cta text-cta-foreground"
          : "bg-accent text-accent-foreground",
      )}
    >
      {tag}
    </span>
  );
}

function Meta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <TagBadge tag={article.tag} />
      <span>{formatDate(article.date)}</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3" /> {article.readMin} menit baca
      </span>
    </p>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="leading-relaxed text-foreground">{block.text}</p>;
    case "h":
      return <h3 className="pt-1 text-base font-bold text-foreground">{block.text}</h3>;
    case "ul":
      return (
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-foreground">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return <NumberedSteps steps={block.items} />;
    case "coupon":
      return (
        <div className="space-y-3">
          <CouponBox />
          <Button asChild size="lg" className="w-full rounded-full">
            <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
              Buka skuling.id <ExternalLink />
            </a>
          </Button>
        </div>
      );
    case "source":
      return (
        <a
          href={block.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline underline-offset-2"
        >
          {block.label} <ExternalLink className="size-3" />
        </a>
      );
  }
}

function ArtikelInfoPage() {
  const { tag, baca } = Route.useSearch();
  const navigate = Route.useNavigate();
  const go = (nextTag: ArticleTag | null, nextBaca: string | null) =>
    navigate({
      to: ".",
      search: makeSearch(nextTag, nextBaca),
      replace: nextBaca === null,
      resetScroll: false,
    });

  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((a) => a.featured) ?? null;
  const list = sorted.filter((a) => !tag || a.tag === tag);
  const showFeatured = featured !== null && (!tag || featured.tag === tag);
  const rest = showFeatured ? list.filter((a) => a.id !== featured.id) : list;
  const reading = ARTICLES.find((a) => a.id === baca) ?? null;

  return (
    <div className="space-y-5">
      <PageHeader
        tone="sky"
        title="Artikel & Info"
        desc="Kabar terbaru SNPMB, TKA, SNBP, SNBT, dan olimpiade — ringkas dan langsung ke intinya."
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tag artikel">
        {[null, ...ARTICLE_TAGS].map((t) => {
          const active = (tag ?? null) === t;
          return (
            <Button
              key={t ?? "semua"}
              type="button"
              size="sm"
              variant={active ? "default" : "outline"}
              aria-pressed={active}
              className="rounded-full"
              onClick={() => go(t, null)}
            >
              {t ?? "Semua"}
            </Button>
          );
        })}
      </div>

      {showFeatured ? (
        <button
          type="button"
          onClick={() => go(tag ?? null, featured.id)}
          className="block w-full rounded-2xl border-2 border-cta bg-cta/15 p-5 text-left transition-colors hover:bg-cta/25 focus-visible:outline-2 focus-visible:outline-ring sm:p-6"
        >
          <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
            <Star className="size-3" /> Artikel unggulan
          </span>
          <span className="block text-lg font-extrabold leading-snug text-foreground sm:text-2xl">
            {featured.title}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-foreground">
            {featured.excerpt}
          </span>
          <span className="mt-3 block">
            <Meta article={featured} />
          </span>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Baca selengkapnya <ArrowRight className="size-4" />
          </span>
        </button>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        {rest.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => go(tag ?? null, a.id)}
            className="card-surface flex min-w-0 flex-col gap-2 p-4 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Meta article={a} />
            <span className="text-base font-bold leading-snug text-foreground">{a.title}</span>
            <span className="text-sm text-muted-foreground">{a.excerpt}</span>
          </button>
        ))}
      </div>

      <SkulingCTA>
        Sudah baca infonya? Saatnya latihan. Pakai kode <SkulingCode /> untuk diskon{" "}
        <strong>10%</strong> langganan Skuling.
      </SkulingCTA>

      <Dialog open={reading !== null} onOpenChange={(open) => !open && go(tag ?? null, null)}>
        <DialogContent className="max-h-[88dvh] max-w-2xl overflow-y-auto rounded-2xl">
          {reading ? (
            <>
              <DialogHeader className="text-left">
                <Meta article={reading} />
                <DialogTitle className="text-xl leading-snug sm:text-2xl">
                  {reading.title}
                </DialogTitle>
                <DialogDescription>{reading.excerpt}</DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm sm:text-base">
                {reading.body.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
