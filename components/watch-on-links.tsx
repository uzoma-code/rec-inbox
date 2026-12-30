import { watchLinksForProviders } from "@/lib/watch-links";

export function WatchOnLinks({
  title,
  providers,
}: {
  title: string;
  providers: string[];
}) {
  const links = watchLinksForProviders(providers, title);

  if (links.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Where to watch isn't available right now.
      </p>
    );
  }

  return (
    <p className="text-sm text-muted-foreground">
      Watch on:{" "}
      {links.map((link, index) => (
        <span key={link.name}>
          {index > 0 ? ", " : null}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {link.name}
          </a>
        </span>
      ))}
    </p>
  );
}
