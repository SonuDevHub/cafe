import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { JOURNAL_POSTS, getPostBySlug } from "@/content/journal";
import { CTABand } from "@/components/site/CTABand";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Story not found — Café Roastique" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — Café Roastique Journal` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:url", content: `/journal/${params.slug}` },
        { property: "og:image", content: post.heroImage },
        { property: "og:type", content: "article" },
        { name: "twitter:image", content: post.heroImage },
      ],
      links: [{ rel: "canonical", href: `/journal/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            author: { "@type": "Organization", name: "Café Roastique" },
          }),
        },
      ],
    };
  },
  notFoundComponent: NotFound,
  component: JournalPost,
});

function NotFound() {
  return (
    <section className="pt-40 pb-32 text-center">
      <div className="mx-auto max-w-xl px-6">
        <div className="eyebrow mb-4">Journal</div>
        <h1 className="font-serif text-4xl">Story not found</h1>
        <p className="mt-4 text-muted-foreground">This story doesn't exist yet.</p>
        <Link to="/journal" className="mt-8 inline-block border-b border-current pb-1 text-sm">
          Back to the Journal →
        </Link>
      </div>
    </section>
  );
}

function JournalPost() {
  const { post } = Route.useLoaderData();
  const others = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <article>
      <header className="relative min-h-[80svh] w-full overflow-hidden">
        <img
          src={post.heroImage}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/70" />
        <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-4xl flex-col justify-end px-6 pb-16 pt-32 lg:px-10">
          <div className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-white/80">
            <span>{post.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span aria-hidden>·</span>
            <span>{post.readMinutes} min read</span>
          </div>
          <h1 className="max-w-4xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {post.title}
          </h1>
        </div>
      </header>

      <div className="py-16 md:py-20 lg:py-16 md:py-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-0">
          <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">
            <span className="float-left mr-3 font-serif text-6xl leading-[0.85] text-primary md:text-7xl">
              {post.body[0]?.charAt(0)}
            </span>
            {post.body[0]?.slice(1)}
          </p>
          <div className="mt-10 space-y-8 text-base leading-relaxed text-foreground/90 md:text-lg">
            {post.body.slice(1).map((para: string, i: number) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <hr className="my-16 border-border" />
          <div className="text-sm text-muted-foreground">
            Written by {post.author}
          </div>
        </div>
      </div>

      <section className="border-t border-border bg-muted py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-serif text-2xl md:text-3xl">Continue the journey</h2>
            <Link to="/journal" className="text-sm text-muted-foreground hover:text-primary">
              All stories →
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                to="/journal/$slug"
                params={{ slug: p.slug }}
                className="group grid grid-cols-[8rem_1fr] items-start gap-5 md:grid-cols-[10rem_1fr]"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-soft lg:rounded-xl">
                  <img
                    src={p.heroImage}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <div className="eyebrow mb-2">{p.category}</div>
                  <div className="font-serif text-xl leading-snug">{p.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Explore more stories from the mountains."
        ctas={[{ label: "Back to the Journal", to: "/journal" }]}
      />
    </article>
  );
}