import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-paper px-6">
      <div className="text-center">
        <p className="kicker">L&rsquo;Économiste</p>
        <h1 className="font-headline text-7xl font-bold text-ink md:text-8xl">404</h1>
        <p className="mx-auto mt-2 max-w-md text-muted">
          Page introuvable. La page que vous recherchez n&rsquo;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Retour à l&rsquo;accueil
        </Link>
      </div>
    </div>
  );
}
