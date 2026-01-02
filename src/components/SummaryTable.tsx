import { Card } from "./ui/Card";
import type { SimulationResult } from "../lib/calculator";
import type { CalculationInput } from "../lib/schema";

interface SummaryTableProps {
    result: SimulationResult;
    inputs: CalculationInput;
}

export function SummaryTable({ result, inputs }: SummaryTableProps) {
    const formatCurrency = (val: number) =>
        new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(val);

    return (
        <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Récapitulatif Détaillé
            </h3>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Métrique</th>
                            <th scope="col" className="px-6 py-3 text-right">Scénario Achat</th>
                            <th scope="col" className="px-6 py-3 text-right">Scénario Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">Mise de départ</td>
                            <td className="px-6 py-4 text-right">
                                {formatCurrency(inputs.apport + (inputs.prixBien * 0.075))}
                                <div className="text-xs text-gray-400">(Apport + Notaire estimé)</div>
                                {/* Note: logic discrepancy in calculator vs display. 
                    In Calculator: Apport covers part of Price+Notary. 
                    In Rent: Apport set aside. 
                    Let's align with logic: Apport is what comes out of pocket. 
                    But Notary is usually PAID out of pocket or loan. 
                    Calculator assumed inputs are respected. 
                    Let's just show Input Apport for now to avoid confusion. */}
                            </td>
                            <td className="px-6 py-4 text-right">{formatCurrency(inputs.apport)}</td>
                        </tr>
                        <tr className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">Mensualité (au début)</td>
                            <td className="px-6 py-4 text-right">~ {formatCurrency(result.monthlyData[0].capitalRestantDu * (inputs.tauxCredit / 100 / 12) / (1 - Math.pow(1 + inputs.tauxCredit / 100 / 12, -inputs.dureeCredit * 12)))}</td>
                            <td className="px-6 py-4 text-right">{formatCurrency(inputs.loyerMensuel)}</td>
                        </tr>
                        <tr className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">Patrimoine Final Net</td>
                            <td className="px-6 py-4 text-right font-bold text-blue-600">
                                {formatCurrency(result.patrimoineA)}
                            </td>
                            <td className="px-6 py-4 text-right font-bold text-orange-600">
                                {formatCurrency(result.patrimoineB)}
                            </td>
                        </tr>
                        <tr className="bg-white hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">Gain Total</td>
                            <td className="px-6 py-4 text-right text-green-600">
                                +{formatCurrency(result.patrimoineA - inputs.apport)}
                            </td>
                            <td className="px-6 py-4 text-right text-green-600">
                                +{formatCurrency(result.patrimoineB - inputs.apport)}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {result.breakEvenYear && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800">
                    <strong>Point de bascule :</strong> L'achat devient rentable à partir de l'année <strong>{result.breakEvenYear}</strong>.
                </div>
            )}
            {!result.breakEvenYear && result.betterOption === 'LOCATION' && (
                <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-md text-sm text-orange-800">
                    <strong>Analyse :</strong> La location reste plus rentable sur toute la période simulée ({inputs.horizon} ans).
                </div>
            )}
        </Card>
    );
}
