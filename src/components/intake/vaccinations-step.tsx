import { PetFile } from "@/components/pets/pet-file";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { PetDraft, VaxDraft } from "@/lib/intake-draft";
import type { VaxRequirement } from "@/lib/vax";
import { VaxUpload } from "./vax-upload";

const EMPTY: VaxDraft = { administeredAt: "", expiresAt: "" };

export function VaccinationsStep({
  businessName,
  slug,
  pets,
  requirements,
  onChange,
}: {
  businessName: string;
  slug: string;
  pets: PetDraft[];
  requirements: VaxRequirement[];
  onChange: (petKey: string, type: string, patch: Partial<VaxDraft>) => void;
}) {
  if (requirements.length === 0) {
    return <p className="text-sm text-mute">{businessName} hasn&apos;t listed any vaccination requirements.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      {pets.map((pet) => (
        <PetFile key={pet.key} tab={pet.name.trim() || "This pet"} label={`${pet.name.trim() || "This pet"}'s vaccines`}>
          <div className="flex flex-col gap-5 p-5">
          {requirements.map((requirement) => {
            const draft = pet.vaccinations[requirement.name] ?? EMPTY;
            const id = (field: string) => `${field}-${pet.key}-${requirement.name}`;
            return (
              <div
                key={requirement.name}
                className="flex flex-col gap-3 border-t border-rule-soft pt-4 first:border-0 first:pt-0"
              >
                <p className="font-bold">
                  {requirement.name}
                  <span className="ml-2 text-sm text-mute">{requirement.required ? "required" : "optional"}</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field htmlFor={id("given")} label="Date given">
                    <Input
                      id={id("given")}
                      type="date"
                      value={draft.administeredAt}
                      onChange={(e) => onChange(pet.key, requirement.name, { administeredAt: e.target.value })}
                    />
                  </Field>
                  <Field htmlFor={id("expires")} label="Expires">
                    <Input
                      id={id("expires")}
                      type="date"
                      value={draft.expiresAt}
                      onChange={(e) => onChange(pet.key, requirement.name, { expiresAt: e.target.value })}
                    />
                  </Field>
                </div>
                <VaxUpload
                  slug={slug}
                  documentUrl={draft.documentUrl}
                  onUploaded={(url) => onChange(pet.key, requirement.name, { documentUrl: url })}
                />
              </div>
            );
          })}
          </div>
        </PetFile>
      ))}
    </div>
  );
}
