import { Card } from "./ui/Card";
import type { SimulationResult } from "../lib/calculator";

interface ResultCardProps {
    result: SimulationResult | null;
}

export function ResultCard({ result }: ResultCardProps) {
    if (!result) {
        return (
            <Card className="h-full flex items-center justify-center text-gray-400 bg-gray-50 border-dashed">
                <p>Entrez vos données pour voir le résultat</p>
            </Card>
        );
    }

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

    return (
        <Card className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 border-b pb-2">
                Résultat après {result.monthlyData.length / 12} ans
            </h2>

            <div className="grid grid-cols-2 gap-4">
                {/* SCENARIO A */}
                <div className={`p-4 rounded-lg border ${result.betterOption === 'ACHAT' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100'}`}>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Scénario Achat</h3>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(result.patrimoineA)}</p>
                    <p className="text-xs text-gray-500 mt-1">Patrimoine Net</p>
                </div>

                {/* SCENARIO B */}
                <div className={`p-4 rounded-lg border ${result.betterOption === 'LOCATION' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100'}`}>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Scénario Location</h3>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(result.patrimoineB)}</p>
                    <p className="text-xs text-gray-500 mt-1">Patrimoine Net</p>
                </div>
            </div>

            <div className="bg-gray-900 text-white p-4 rounded-lg text-center">
                <p className="text-sm opacity-80 mb-1">Différence de patrimoine</p>
                <p className="text-3xl font-bold">
                    {formatCurrency(result.difference)}
                </p>
                <p className="text-sm font-medium text-blue-300 mt-2">
                    {result.betterOption === 'ACHAT' ? "L'ACHAT" : "LA LOCATION"} est gagnant(e)
                </p>
            </div>
        </Card>
    );
}
