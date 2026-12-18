import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto flex flex-wrap items-baseline justify-between gap-2 border-t border-rule py-5">
      <p className="text-sm text-mute">{site.tagline}</p>
      <p className="text-sm text-mute">
        Built by{" "}
        <a href={site.author.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
          {site.author.name}
        </a>
      </p>
    </footer>
  );
}
