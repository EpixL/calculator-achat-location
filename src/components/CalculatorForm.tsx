import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, type CalculationInput } from "../lib/schema";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { Separator } from "./ui/Separator";
import { Modal } from "./ui/Modal";
import { SettingsModalContent } from "./SettingsModalContent";

interface CalculatorFormProps {
    onCalculate: (data: CalculationInput) => void;
}

export function CalculatorForm({ onCalculate }: CalculatorFormProps) {
    const [isAdvanced, setIsAdvanced] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const methods = useForm<CalculationInput>({
        resolver: zodResolver(formSchema) as any,
        mode: "onChange",
        defaultValues: {
            prixBien: 250000,
            apport: 50000,
            dureeCredit: 20,
            tauxCredit: 3.8,
            loyerMensuel: 900,
            horizon: 15,
            // Advanced Defaults
            chargesCoproMensuel: 150,
            fraisNotairePct: 7.5,
            fraisAgencePct: 5,
            entretienAnnuelPct: 1,
            taxeFonciereMois: 1,
            assuranceEmprunteurPct: 0.3,
            rendementEpargne: 7,
            valorisationImmo: 2,
            inflationLoyer: 1.5,
        },
    });

    const { register, handleSubmit, formState: { errors, isValid } } = methods;

    return (
        <>
            <Card>
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit((data) => onCalculate(data as CalculationInput))} className="space-y-5">
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-lg font-semibold text-gray-900">Paramètres</h2>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsSettingsOpen(true)}
                                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                                    title="Paramètres avancés détaillés"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsAdvanced(!isAdvanced)}
                                    className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors"
                                >
                                    {isAdvanced ? "Masquer Avancé" : "Mode Avancé"}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Prix du Bien"
                                type="number"
                                {...register("prixBien", { valueAsNumber: true })}
                                error={errors.prixBien?.message}
                                suffix="€"
                            />
                            <Input
                                label="Apport Personnel"
                                type="number"
                                {...register("apport", { valueAsNumber: true })}
                                error={errors.apport?.message}
                                suffix="€"
                            />
                            <Input
                                label="Durée Crédit"
                                type="number"
                                {...register("dureeCredit", { valueAsNumber: true })}
                                error={errors.dureeCredit?.message}
                                suffix="ans"
                            />
                            <Input
                                label="Taux Crédit (Global)"
                                type="number"
                                step="0.01"
                                {...register("tauxCredit", { valueAsNumber: true })}
                                error={errors.tauxCredit?.message}
                                suffix="%"
                            />
                            <Input
                                label="Loyer Mensuel Équivalent"
                                type="number"
                                {...register("loyerMensuel", { valueAsNumber: true })}
                                error={errors.loyerMensuel?.message}
                                suffix="€"
                            />
                            <Input
                                label="Durée simulation"
                                type="number"
                                {...register("horizon", { valueAsNumber: true })}
                                error={errors.horizon?.message}
                                suffix="ans"
                            />
                        </div>

                        {isAdvanced && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-5">
                                <Separator />

                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Charges Propriétaire</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Charges Copro (Mensuel)"
                                            type="number"
                                            {...register("chargesCoproMensuel", { valueAsNumber: true })}
                                            error={errors.chargesCoproMensuel?.message}
                                            suffix="€"
                                        />
                                        <Input
                                            label="Entretien (% Prix Bien/an)"
                                            type="number"
                                            step="0.1"
                                            {...register("entretienAnnuelPct", { valueAsNumber: true })}
                                            error={errors.entretienAnnuelPct?.message}
                                            suffix="%"
                                        />
                                        <Input
                                            label="Frais Notaire"
                                            type="number"
                                            step="0.1"
                                            {...register("fraisNotairePct", { valueAsNumber: true })}
                                            error={errors.fraisNotairePct?.message}
                                            suffix="%"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Hypothèses Marché</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Rendement Épargne (ETF)"
                                            type="number"
                                            step="0.1"
                                            {...register("rendementEpargne", { valueAsNumber: true })}
                                            error={errors.rendementEpargne?.message}
                                            suffix="%"
                                        />
                                        <Input
                                            label="Valorisation Immo (An)"
                                            type="number"
                                            step="0.1"
                                            {...register("valorisationImmo", { valueAsNumber: true })}
                                            error={errors.valorisationImmo?.message}
                                            suffix="%"
                                        />
                                        <Input
                                            label="Inflation Loyer"
                                            type="number"
                                            step="0.1"
                                            {...register("inflationLoyer", { valueAsNumber: true })}
                                            error={errors.inflationLoyer?.message}
                                            suffix="%"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <Button type="submit" className="w-full mt-4" disabled={!isValid}>
                            Calculer
                        </Button>
                    </form>
                </FormProvider>
            </Card>

            <Modal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                title="Paramètres Avancés"
            >
                <FormProvider {...methods}>
                    <SettingsModalContent />
                    <div className="mt-6 flex justify-end">
                        <Button onClick={() => setIsSettingsOpen(false)}>Fermer</Button>
                    </div>
                </FormProvider>
            </Modal>
        </>
    );
}
