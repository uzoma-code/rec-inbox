"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RecInboxLogo } from "@/components/rec-inbox-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { useAuth } from "./auth-provider";

const links = [
  { href: "/", label: "To watch" },
  { href: "/watched", label: "Watched" },
  { href: "/favorites", label: "Favorites" },
  { href: "/possible-new-faves", label: "New faves" },
];

function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-1.5 text-sm">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-full px-3.5 py-1.5 font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <Link
      href="/"
      className="font-heading flex items-center gap-2.5 text-xl font-semibold tracking-tight text-foreground"
    >
      <RecInboxLogo size={34} />
      <span>Rec Inbox</span>
    </Link>
  );
}

export function AppNav() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();

  if (pathname === "/sign-in") {
    return (
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-6 py-5 md:px-8">
          <Brand />
          <ThemeToggle />
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-[720px] flex-col gap-5 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <Brand />
          <NavLinks />
        </div>
        <div className="flex items-center gap-3 text-sm">
          {user ? (
            <span className="max-w-[12rem] truncate text-muted-foreground">
              {user.email}
            </span>
          ) : null}
          <ThemeToggle />
          {user ? (
            <Button variant="outline" size="sm" onClick={() => void signOut()}>
              Sign out
            </Button>
          ) : null}
        </div>
      </div>
    </header>
  );
}