import { currentUser } from "@clerk/nextjs/server";

import { Topbar } from "@/components/app/topbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { featureFlags } from "@/lib/env";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  let email = "";
  let name = "";
  if (featureFlags.clerkEnabled) {
    const user = await currentUser();
    email = user?.emailAddresses[0]?.emailAddress ?? "";
    name = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  }

  return (
    <>
      <Topbar title="Settings" />
      <main className="container max-w-3xl py-10">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              Managed via Clerk. Open the user menu to edit name, email, or
              avatar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} readOnly />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={email} readOnly />
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
