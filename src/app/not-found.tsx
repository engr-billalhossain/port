import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonStyles } from "@/lib/styles";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
        404 · Not Found
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className={buttonStyles("primary", "lg", "mt-8")}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to portfolio
      </Link>
    </main>
  );
}
