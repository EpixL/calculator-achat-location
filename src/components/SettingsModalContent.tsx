import { useFormContext } from "react-hook-form";
import { Input } from "./ui/Input";
import type { CalculationInput } from "../lib/schema";

export function SettingsModalContent() {
    const { register, formState: { errors } } = useFormContext<CalculationInput>();

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 border-b pb-1">Frais d'Acquisition & Détention</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Frais d'Agence (%)"
                        type="number"
                        step="0.1"
                        {...register("fraisAgencePct", { valueAsNumber: true })}
                        error={errors.fraisAgencePct?.message}
                        suffix="%"
                    />
                    <Input
                        label="Assurance Emprunteur (%)"
                        type="number"
                        step="0.01"
                        {...register("assuranceEmprunteurPct", { valueAsNumber: true })}
                        error={errors.assuranceEmprunteurPct?.message}
                        suffix="%"
                    />
                    <Input
                        label="Taxe Foncière (Mois de loyer)"
                        type="number"
                        step="0.1"
                        {...register("taxeFonciereMois", { valueAsNumber: true })}
                        error={errors.taxeFonciereMois?.message}
                        suffix="mois"
                    />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    La taxe foncière est estimée ici en "nombre de mois de loyer équivalent" pour simplifier l'indexation, mais vous pouvez ajuster ce ratio.
                </p>
            </div>
        </div>
    );
}
