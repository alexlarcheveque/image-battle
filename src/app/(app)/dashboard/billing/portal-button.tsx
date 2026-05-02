"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function ManagePortalButton() {
  const [pending, setPending] = useState(false);

  async function open() {
    setPending(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else toast.error(data.error ?? "Could not open billing portal.");
    } catch {
      toast.error("Network error.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Button onClick={open} disabled={pending}>
      {pending ? "Opening..." : "Manage subscription"}
    </Button>
  );
}
