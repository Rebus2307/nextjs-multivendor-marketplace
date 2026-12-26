import Link from "next/link";

export function StoreFooter() {
  return (
    <footer className="mt-16 border-t-4 border-foreground bg-foreground text-card">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-lg font-black uppercase tracking-tight">
            MKT BRUTAL · Marketplace Multivendor
          </p>
          <p className="mt-1 font-mono text-xs text-card/70">
            Next.js 15 · Payload CMS v3 · tRPC v11 · Stripe Connect (modo test)
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-xs font-bold uppercase">
          <Link href="/" className="underline-offset-4 hover:underline">
            Catálogo
          </Link>
          <Link href="/register" className="underline-offset-4 hover:underline">
            Crear tienda
          </Link>
          <Link href="/admin" className="underline-offset-4 hover:underline">
            Panel CMS
          </Link>
        </div>
      </div>
    </footer>
  );
}
