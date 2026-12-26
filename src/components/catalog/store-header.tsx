import { LayoutDashboard, LogIn, ShoppingBag, Store, UserPlus } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth/session";

interface StoreHeaderProps {
  tenantName?: string | null;
}

export async function StoreHeader({ tenantName }: StoreHeaderProps) {
  const { user, tenantSlug } = await getSession();
  const brandLabel = tenantName ?? (tenantSlug ? tenantSlug : "MKT BRUTAL");

  return (
    <header className="sticky top-0 z-40 border-b-4 border-foreground bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center border-3 border-foreground bg-primary brutal-shadow-sm transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <Store className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-black uppercase tracking-tight sm:text-xl">
              {brandLabel}
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {tenantSlug ? `${tenantSlug}.localhost` : "Marketplace Multi-Tenant"}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap items-center gap-2"
        >
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-none border-2 border-foreground bg-background font-bold brutal-shadow-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <Link href="/trpc-check">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Diagnóstico</span>
            </Link>
          </Button>

          {user ? (
            <Button
              asChild
              size="sm"
              className="rounded-none border-2 border-foreground bg-secondary font-black uppercase text-foreground brutal-shadow-sm hover:bg-secondary/90"
            >
              <Link href="/dashboard">
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <span>Mi panel</span>
              </Link>
            </Button>
          ) : (
            <>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-none border-2 border-foreground font-bold brutal-shadow-sm"
              >
                <Link href="/login">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Entrar</span>
                </Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="rounded-none border-2 border-foreground bg-primary font-black uppercase text-foreground brutal-shadow-sm hover:bg-primary/90"
              >
                <Link href="/register">
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Vender</span>
                </Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
