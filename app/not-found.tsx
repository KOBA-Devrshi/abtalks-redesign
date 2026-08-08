import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-text-muted">
        <Compass size={26} />
      </div>
      <h1 className="mt-5 text-lg font-bold text-white">That day isn&apos;t on the map</h1>
      <p className="mt-2 max-w-xs text-sm text-text-secondary">
        This challenge runs for 60 days. Head back to your dashboard to find today&apos;s task.
      </p>
      <Link href="/dashboard" className="mt-6">
        <Button size="sm">Back to Dashboard</Button>
      </Link>
    </main>
  );
}
