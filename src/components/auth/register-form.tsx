"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

interface RegisterFormProps {
  rootDomain: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

export function RegisterForm({ rootDomain }: RegisterFormProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeSlug, setStoreSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isPending, setIsPending] = useState(false);

  function handleStoreNameChange(value: string) {
    setStoreName(value);
    if (!slugTouched) {
      setStoreSlug(slugify(value));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsPending(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          password,
          storeName,
          storeSlug,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        details?: Record<string, string[]>;
      };

      if (!response.ok) {
        setError(data.error ?? "No se pudo completar el registro.");
        if (data.details) {
          setFieldErrors(data.details);
        }
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Error de conexión al registrar la cuenta.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="username" className="block text-sm font-bold uppercase tracking-wide">
            Usuario
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            placeholder="juan-perez"
            className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
          />
          {fieldErrors.username?.[0] ? (
            <p className="text-xs font-bold text-destructive">{fieldErrors.username[0]}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-bold uppercase tracking-wide">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vendedor@correo.com"
            className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
          />
          {fieldErrors.email?.[0] ? (
            <p className="text-xs font-bold text-destructive">{fieldErrors.email[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-sm font-bold uppercase tracking-wide">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mínimo 8 caracteres"
          className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
        />
        {fieldErrors.password?.[0] ? (
          <p className="text-xs font-bold text-destructive">{fieldErrors.password[0]}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="storeName" className="block text-sm font-bold uppercase tracking-wide">
          Nombre de tu tienda
        </label>
        <input
          id="storeName"
          name="storeName"
          type="text"
          required
          value={storeName}
          onChange={(e) => handleStoreNameChange(e.target.value)}
          placeholder="Tienda A"
          className="w-full border-2 border-foreground bg-background px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
        />
        {fieldErrors.storeName?.[0] ? (
          <p className="text-xs font-bold text-destructive">{fieldErrors.storeName[0]}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="storeSlug" className="block text-sm font-bold uppercase tracking-wide">
          Subdominio (slug)
        </label>
        <input
          id="storeSlug"
          name="storeSlug"
          type="text"
          required
          value={storeSlug}
          onChange={(e) => {
            setSlugTouched(true);
            setStoreSlug(e.target.value.toLowerCase());
          }}
          placeholder="tienda-a"
          className="w-full border-2 border-foreground bg-background px-3 py-2.5 font-mono text-sm font-medium outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
        />
        <p className="font-mono text-xs text-muted-foreground">
          Vista previa: http://{storeSlug || "tu-tienda"}.{rootDomain}
        </p>
        {fieldErrors.storeSlug?.[0] ? (
          <p className="text-xs font-bold text-destructive">{fieldErrors.storeSlug[0]}</p>
        ) : null}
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
        {isPending ? "Creando tienda..." : "Registrar cuenta y tienda"}
      </Button>

      <p className="pt-2 text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-bold text-foreground underline underline-offset-4">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
