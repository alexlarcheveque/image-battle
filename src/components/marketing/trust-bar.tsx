import { trustLogos } from "@/lib/site-config";

export function TrustBar() {
  return (
    <section className="border-y bg-muted/20 py-10">
      <div className="container">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Powering MVPs at
        </p>
        <div className="mt-6 grid grid-cols-3 items-center gap-y-6 sm:grid-cols-6">
          {trustLogos.map((logo) => (
            <div
              key={logo}
              className="flex justify-center text-center text-lg font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
