/** One lined field on a pet's file, like a printed form: small caps name over the value. */
export function DetailField({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="border-b border-rule pb-1.5">
      <dt className="label text-mute">{label}</dt>
      <dd className="mt-0.5 break-words">{value || "—"}</dd>
    </div>
  );
}
