import { Check } from "lucide-react";
import { PetFile } from "@/components/pets/pet-file";
import { PetTile } from "@/components/pets/pet-tile";

const FIELDS = [
  { label: "Name", value: "Mochi" },
  { label: "Breed", value: "Shiba Inu" },
  { label: "Notes", value: "Nervous around clippers" },
];

const RECORDS = [
  { label: "Rabies", value: "Mar 2028" },
  { label: "DHPP", value: "Jan 2027" },
  { label: "Grooming agreement", value: "Signed" },
];

/** The landing page's picture: an example pet file with a Verified stamp. Decorative sample data. */
export function HeroFile() {
  return (
    <div aria-hidden="true" className="w-full max-w-md min-w-0 flex-1 basis-80">
      <PetFile tab="Mochi">
        <div className="relative flex flex-col gap-4 p-5">
          <span className="absolute top-4 right-4 -rotate-4 rounded-xs border-2 border-verified px-2 py-0.5 text-xs font-bold tracking-[0.08em] text-verified uppercase">
            Verified
          </span>
          <div className="flex gap-4">
            <PetTile name="Mochi" species="Dog" size="lg" className="h-36 w-28" />
            <dl className="flex min-w-0 flex-1 flex-col gap-2.5 pt-8">
              {FIELDS.map((field) => (
                <div key={field.label} className="border-b border-rule pb-1.5">
                  <dt className="label text-mute">{field.label}</dt>
                  <dd className="mt-0.5 truncate">{field.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="divide-y divide-rule-soft border-t border-rule-soft">
            {RECORDS.map((record) => (
              <li key={record.label} className="flex justify-between gap-3 py-2.5 text-[15px]">
                <span>{record.label}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-verified">
                  <Check className="size-4" strokeWidth={2.6} />
                  {record.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PetFile>
    </div>
  );
}
