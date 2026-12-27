import { Link } from "@tanstack/react-router";
import { Heart, LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/i18n";

function initials(name: string) {
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function UserMenu() {
  const { user, profile, loading, signOut } = useAuth();
  const { t } = useLanguage();

  if (loading) {
    return <div className="size-11 shrink-0 animate-pulse rounded-full bg-muted" aria-hidden />;
  }

  if (!user) {
    return (
      <Link
        to="/auth"
        search={{ mode: "login" }}
        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-border bg-card/85 px-4 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:border-primary/45 hover:text-primary active:scale-[0.98] whitespace-nowrap"
      >
        <UserRound className="size-4" aria-hidden="true" />
        <span>{t.userMenu.signIn}</span>
      </Link>
    );
  }

  const name = profile?.display_name || user.email?.split("@")[0] || "Member";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t.userMenu.accountMenu}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center overflow-hidden rounded-full border border-border bg-primary-soft text-sm font-bold text-primary transition-all hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95"
      >
        {profile?.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={name}
            loading="lazy"
            decoding="async"
            className="size-11 object-cover"
          />
        ) : (
          <span>{initials(name) || "T"}</span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-2xl">
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="truncate text-sm font-semibold">{name}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/dashboard" className="cursor-pointer gap-2">
            <LayoutDashboard className="size-4" /> {t.userMenu.dashboard}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/dashboard" hash="favorites" className="cursor-pointer gap-2">
            <Heart className="size-4" /> {t.userMenu.savedFavorites}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/dashboard" hash="settings" className="cursor-pointer gap-2">
            <Settings className="size-4" /> {t.userMenu.accountSettings}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => void signOut()} className="cursor-pointer gap-2">
          <LogOut className="size-4" /> {t.userMenu.logOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
