import { Link } from "@tanstack/react-router";
import type { JournalPost } from "@/content/journal";

export function JournalCard({ post, size = "md" }: { post: JournalPost; size?: "md" | "lg" }) {
  const ratio = size === "lg" ? "aspect-[4/3]" : "aspect-[4/5]";
  return (
    <Link to="/journal/$slug" params={{ slug: post.slug }} className="group block">
      <div className={`overflow-hidden rounded-lg shadow-soft lg:rounded-xl ${ratio}`}>
        <img
          src={post.heroImage}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-5">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>{post.category}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString("en-GB", {
              month: "short",
              year: "numeric",
            })}
          </time>
        </div>
        <h3 className="mt-3 font-serif text-2xl leading-snug md:text-3xl">
          {post.title}
        </h3>
        <p className="mt-3 text-sm leading-[1.75] text-muted-foreground line-clamp-3">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}