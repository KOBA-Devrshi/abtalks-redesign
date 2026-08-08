import Link from "next/link";
import { IdCard, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function PortfolioPassportCard({
  username,
  daysCompleted,
  totalDays,
}: {
  username: string;
  daysCompleted: number;
  totalDays: number;
}) {
  const pct = Math.round((daysCompleted / totalDays) * 100);
  return (
    <Link href={`/profile/${username}`}>
      <Card className="group p-5 transition-colors hover:border-primary/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary">
              <IdCard size={17} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Portfolio Passport</p>
              <p className="text-xs text-text-muted">
                Your public, recruiter-ready proof of work
              </p>
            </div>
          </div>
          <ArrowUpRight
            size={16}
            className="text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </div>
        <div className="mt-4">
          <div className="mb-1.5 flex items-baseline justify-between text-xs">
            <span className="text-text-secondary">
              {daysCompleted} / {totalDays} days documented
            </span>
            <span className="font-semibold text-primary">{pct}%</span>
          </div>
          <ProgressBar value={pct} barClassName="bg-gradient-to-r from-primary to-indigo-400" />
        </div>
      </Card>
    </Link>
  );
}
