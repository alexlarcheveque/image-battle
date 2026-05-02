import Link from "next/link";
import { Rocket } from "lucide-react";

import { siteConfig, footerNav } from "@/lib/site-config";
import { NewsletterForm } from "@/components/marketing/newsletter-form";

export function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Rocket className="size-5 text-primary" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 max-w-sm">
              <p className="mb-2 text-sm font-medium">
                Get launch tips, weekly.
              </p>
              <NewsletterForm />
            </div>
          </div>
          {(Object.keys(footerNav) as Array<keyof typeof footerNav>).map(
            (group) => (
              <div key={group}>
                <h4 className="mb-3 text-sm font-semibold">{group}</h4>
                <ul className="space-y-2 text-sm">
                  {footerNav[group].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex gap-4">
            <Link href={siteConfig.links.twitter} target="_blank" rel="noreferrer">
              Twitter
            </Link>
            <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
