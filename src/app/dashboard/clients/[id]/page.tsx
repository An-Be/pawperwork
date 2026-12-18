import Link from "next/link";
import { notFound } from "next/navigation";
import { AuditTimeline } from "@/components/activity/audit-timeline";
import { DetailField } from "@/components/clients/detail-field";
import { RemindButton } from "@/components/clients/remind-button";
import { ResendIntakeButton } from "@/components/clients/resend-intake-button";
import { VerifyButton } from "@/components/clients/verify-button";
import { Panel } from "@/components/dashboard/panel";
import { PetFile } from "@/components/pets/pet-file";
import { PetTile } from "@/components/pets/pet-tile";
import { VaxStatusTag } from "@/components/vax/vax-status";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { requireBusiness } from "@/lib/server/auth";
import { getClientAuditLog, getClientDetail } from "@/lib/server/queries";
import { parseId } from "@/lib/validation";
import { currentRecordForType } from "@/lib/vax";

// Never a client's name: page titles end up in browser history and analytics.
export const metadata = { title: "Client" };

function joined(...parts: (string | null)[]) {
  return parts.filter(Boolean).join(" · ") || null;
}

export default async function ClientDetailPage({ params }: PageProps<"/dashboard/clients/[id]">) {
  const business = await requireBusiness();
  const clientId = parseId((await params).id);
  if (!clientId) notFound();
  const [detail, activity] = await Promise.all([
    getClientDetail(business.id, clientId),
    getClientAuditLog(business.id, clientId),
  ]);
  if (!detail) notFound();

  const { client, pets, waivers } = detail;
  const signedWaiverIds = new Set(client.waiverSignatures.map((signature) => signature.waiverId));
  const unsigned = waivers.filter((waiver) => !signedWaiverIds.has(waiver.id));

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <Link href="/dashboard/clients" className="w-fit text-sm text-mute underline-offset-4 hover:text-ink hover:underline">
          ← All clients
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="display text-[34px]">
              {client.firstName} {client.lastName}
            </h1>
            <p className="mt-2 text-sm text-mute">
              {client.email}
              {client.phone ? ` · ${client.phone}` : ""} · submitted {formatDate(client.createdAt)}
            </p>
          </div>
          <VaxStatusTag status={detail.status} />
        </div>
        <div className="flex flex-wrap gap-2">
          <RemindButton clientId={client.id} />
          <ResendIntakeButton clientId={client.id} />
          {/* A plain <a>: next/link would client-navigate instead of downloading the PDF. */}
          <a href={`/api/clients/${client.id}/packet`} className={buttonVariants({ variant: "outline" })}>
            Export PDF
          </a>
        </div>
      </div>

      <section className="flex flex-col gap-8">
        {pets.map((pet) => (
          <PetFile key={pet.id} tab={pet.name}>
            <div className="flex flex-wrap gap-6 p-5 sm:p-6">
              <PetTile name={pet.name} species={pet.species} size="lg" />
              <div className="flex min-w-0 flex-1 basis-80 flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="display text-[30px]">{pet.name}</h2>
                    <p className="text-[15px] text-mute">
                      {pet.species}
                      {pet.breed ? ` · ${pet.breed}` : ""}
                    </p>
                  </div>
                  <VaxStatusTag status={pet.summary.overall} />
                </div>
                <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  <DetailField label="Born" value={pet.birthDate ? formatDate(pet.birthDate) : null} />
                  <DetailField label="Weight" value={pet.weight ? `${pet.weight} lb` : null} />
                  <DetailField label="Color" value={pet.color} />
                  <DetailField label="Vet" value={joined(pet.vetName, pet.vetPhone)} />
                  <DetailField label="Emergency" value={joined(pet.emergencyName, pet.emergencyPhone)} />
                </dl>
              </div>
            </div>

            {pet.behaviorNotes || pet.medicalNotes ? (
              <div className="grid border-t border-rule-soft sm:grid-cols-2">
                {pet.behaviorNotes ? (
                  <div className="px-5 py-4 sm:px-6">
                    <h3 className="label mb-1.5 text-mute">Behavior</h3>
                    <p className="text-[15px] leading-relaxed">{pet.behaviorNotes}</p>
                  </div>
                ) : null}
                {pet.medicalNotes ? (
                  <div className="px-5 py-4 sm:px-6">
                    <h3 className="label mb-1.5 text-mute">Medical</h3>
                    <p className="text-[15px] leading-relaxed">{pet.medicalNotes}</p>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="border-t border-rule-soft px-5 pt-4 pb-2 sm:px-6">
              <h3 className="display text-[22px]">Vaccines</h3>
              <ul className="divide-y divide-rule-soft">
                {pet.summary.byType.map((entry) => {
                  const record = currentRecordForType(pet.vaccinations, entry.type);
                  return (
                    <li key={entry.type} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5">
                      <div className="min-w-40 flex-1">
                        <p className="font-bold">
                          {entry.type}
                          {entry.required ? null : <span className="ml-2 text-sm font-normal text-mute">optional</span>}
                        </p>
                        <p className="text-sm text-mute">
                          {entry.expiresAt ? `Good until ${formatDate(entry.expiresAt)}` : "No expiry date on file"}
                          {record?.administeredAt ? ` · given ${formatDate(record.administeredAt)}` : ""}
                        </p>
                      </div>
                      <VaxStatusTag status={entry.status} />
                      {record?.documentUrl ? (
                        <a
                          href={record.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold underline underline-offset-4"
                        >
                          View record
                        </a>
                      ) : null}
                      {record ? (
                        <>
                          {entry.verified ? (
                            <span className="-rotate-4 rounded-xs border-2 border-verified px-2 py-0.5 text-xs font-bold tracking-[0.08em] text-verified uppercase">
                              Verified
                            </span>
                          ) : null}
                          <VerifyButton vaccinationId={record.id} verified={entry.verified} />
                        </>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </PetFile>
        ))}
      </section>

      <Panel title="Waivers" className="flex flex-col gap-4">
        {client.waiverSignatures.length === 0 && unsigned.length === 0 ? (
          <p className="text-sm text-mute">You don&apos;t have any waivers set up.</p>
        ) : null}

        {client.waiverSignatures.map((signature) => {
          const waiver = waivers.find((w) => w.id === signature.waiverId);
          const superseded = waiver !== undefined && waiver.version !== signature.waiverVersion;
          return (
            <div key={signature.id} className="flex flex-col gap-1 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-bold">{signature.waiver.title}</p>
                {/* Signatures stay pinned to the version signed. */}
                <span className="rounded-xs border border-rule px-2 py-0.5 text-xs font-semibold text-mute">
                  Version {signature.waiverVersion}
                </span>
                {superseded ? <span className="text-sm text-mute">now on version {waiver?.version}</span> : null}
              </div>
              <p>
                Signed <span className="font-medium">{signature.signatureText}</span> on{" "}
                {signature.signedAt.toISOString()}
              </p>
              <p className="text-xs break-all text-mute">
                IP {signature.ipAddress ?? "unknown"} · SHA-256 {signature.documentHash}
              </p>
            </div>
          );
        })}

        {unsigned.map((waiver) => (
          <div
            key={waiver.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-alert p-3 text-sm"
          >
            <p>
              <span className="font-bold">{waiver.title}</span>{" "}
              <span className="font-semibold text-alert">not signed</span>
              <span className="text-mute"> (version {waiver.version})</span>
            </p>
            <ResendIntakeButton clientId={client.id} size="sm" />
          </div>
        ))}
      </Panel>

      <Panel title="Activity">
        <AuditTimeline entries={activity} emptyLabel="No activity recorded for this client yet." />
      </Panel>
    </div>
  );
}
