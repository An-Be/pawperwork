import Link from "next/link";
import { IntakeLink } from "@/components/dashboard/intake-link";
import { Panel } from "@/components/dashboard/panel";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { requireBusiness } from "@/lib/server/auth";
import { getOverview } from "@/lib/server/queries";

export const metadata = { title: "Overview" };

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

/** Vaccination status is derived from dates on every request, never stored. */
export default async function DashboardPage() {
  const business = await requireBusiness();
  const overview = await getOverview(business.id);

  // Each count wears the stamp shape of its status (see VaxStatusTag):
  // solid for things that block a visit, dashed for things that are coming up.
  const counts = [
    { label: "Expired", value: overview.expired, hint: "pets with a required vaccine past its date", stamp: "solid" },
    { label: "Expiring soon", value: overview.expiring, hint: "pets with a required vaccine due within 30 days", stamp: "dashed" },
    { label: "Missing", value: overview.missing, hint: "pets with no record on file, or one with no expiry date", stamp: "solid" },
    {
      label: "Unsigned waivers",
      value: overview.clientsWithUnsignedWaivers,
      hint: "clients who haven't signed every waiver",
      stamp: "solid",
    },
  ] as const;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <div>
          <span className="text-sm text-mute">{business.name}</span>
          <h1 className="display text-[34px]">Overview</h1>
          <p className="mt-2 text-sm text-mute">
            {plural(overview.totalClients, "client")} · {plural(overview.totalPets, "pet")}
          </p>
        </div>
        <IntakeLink slug={business.slug} />
      </div>

      <section>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {counts.map((count) => (
            <li key={count.label} className="sheet flex flex-col gap-3 p-5">
              <span
                className={cn(
                  "self-start rounded-xs border-2 px-2.5 py-1 text-[13px] font-bold leading-4",
                  count.value === 0
                    ? "border-rule text-mute"
                    : count.stamp === "dashed"
                      ? "border-dashed border-pending text-pending"
                      : "border-alert text-alert",
                )}
              >
                {count.label}
              </span>
              <span className="display text-5xl">{count.value}</span>
              <span className="text-sm text-mute">{count.hint}</span>
            </li>
          ))}
        </ul>
      </section>

      {overview.unverified > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-dashed border-pending bg-sheet px-4 py-3">
          <p className="text-sm">
            {plural(overview.unverified, "uploaded record")} not yet checked against the certificate.
          </p>
          <Link href="/dashboard/clients" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Review
          </Link>
        </div>
      ) : null}

      <Panel title="Recent intakes">
        {overview.recentIntakes.length === 0 ? (
          <p className="text-sm text-mute">No intakes yet. Share your intake link to get the first one.</p>
        ) : (
          <ul className="divide-y divide-rule">
            {overview.recentIntakes.map((intake) => (
              <li key={intake.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/dashboard/clients/${intake.id}`}
                    className="text-base font-bold underline-offset-4 hover:underline"
                  >
                    {intake.name}
                  </Link>
                  <p className="truncate text-sm text-mute">{intake.petNames.join(", ") || "No pets"}</p>
                </div>
                <span className="shrink-0 text-sm text-mute">{formatDate(intake.createdAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
