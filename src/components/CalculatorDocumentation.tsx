import { Card } from "./ui/Card";

export function CalculatorDocumentation() {
    return (
        <Card className="prose prose-sm max-w-none text-gray-600">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Comprendre le calcul</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-medium text-gray-900 mb-2">🏠 Scénario Achat</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li><strong>Coût Initial :</strong> Apport Personnel + Frais de Notaire (perdus).</li>
                        <li><strong>Mensualité :</strong> Remboursement Crédit + Assurance + Taxe Foncière + Charges Copropriété + Entretien.</li>
                        <li><strong>Capital :</strong> La part "Capital" du crédit augmente votre patrimoine net. La part "Intérêts" est perdue.</li>
                        <li><strong>Valeur du Bien :</strong> Le bien s'apprécie chaque année selon le taux de valorisation choisi.</li>
                        <li><strong>Épargne :</strong> Si la mensualité totale est inférieure au loyer (rare), la différence est placée.</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium text-gray-900 mb-2">📈 Scénario Location</h4>
                    <ul className="list-disc list-inside space-y-1">
                        <li><strong>Capital Initial :</strong> Votre apport personnel est entièrement placé en bourse (ETF).</li>
                        <li><strong>Mensualité :</strong> Loyer (indexé sur l'inflation).</li>
                        <li><strong>Effort d'Épargne :</strong> Si louer coûte moins cher qu'acheter (loyer &lt; mensualité crédit + charges), la différence est investie chaque mois.</li>
                        <li><strong>Rendement :</strong> L'épargne (initiale + mensuelle) compose selon le rendement choisi (ex: 7% pour un ETF World).</li>
                    </ul>
                </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 text-blue-800 rounded-lg text-xs">
                <strong>Note :</strong> Ce simulateur prend en compte l'inflation (loyers, charges) et compare le <em>Patrimoine Net</em> final (Valeur des actifs - Dettes restantes).
            </div>
        </Card>
    );
}
