import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

export function AuthSlot() {
  return (
    <>
      <SignedOut>
        <Button asChild variant="ghost" size="sm">
          <Link href="/sign-in">Log in</Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/sign-up">Get started</Link>
        </Button>
      </SignedOut>
      <SignedIn>
        <Button asChild size="sm" variant="outline">
          <Link href="/dashboard">Dashboard</Link>
        </Button>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
    </>
  );
}
