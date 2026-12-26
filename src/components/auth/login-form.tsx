"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "No se pudo iniciar sesión.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Error de conexión al iniciar sesión.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-bold uppercase tracking-wide">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@correo.com"
          className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-sm font-bold uppercase tracking-wide">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="border-2 border-foreground bg-destructive/15 px-3 py-2 text-sm font-bold text-destructive"
        >
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="w-full rounded-none border-2 border-foreground font-black uppercase shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      >
        {isPending ? "Entrando..." : "Iniciar sesión"}
      </Button>

      <p className="pt-2 text-center text-sm text-muted-foreground">
        ¿Aún no tienes tienda?{" "}
        <Link href="/register" className="font-bold text-foreground underline underline-offset-4">
          Crear cuenta y tienda
        </Link>
      </p>
    </form>
  );
}
