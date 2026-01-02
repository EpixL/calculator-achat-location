import { calculateSimulation } from "../src/lib/calculator";
import { CALCULATION_DEFAULTS } from "../src/lib/schema";

const inputs = {
    prixBien: 200000,
    apport: 50000,
    dureeCredit: 20,
    tauxCredit: 4.0,
    loyerMensuel: 800,
    horizon: 20,

    // Defaults
    chargesCoproMensuel: 150,
    rendementEpargne: 7,
    valorisationImmo: 2,
    inflationLoyer: 1.5,
    fraisNotairePct: 7.5,
    fraisAgencePct: 5,
    entretienAnnuelPct: 1,
    taxeFonciereMois: 1,
    assuranceEmprunteurPct: 0.3,
};

console.log("--- Starting Verification ---");
console.log("Inputs:", inputs);
const result = calculateSimulation(inputs);

console.log("\n--- Results ---");
console.log(`Patrimoine A (Achat): ${result.patrimoineA} €`);
console.log(`Patrimoine B (Location): ${result.patrimoineB} €`);
console.log(`Difference: ${result.difference} €`);
console.log(`Best Option: ${result.betterOption}`);
console.log(`Break-Even Year: ${result.breakEvenYear ?? "None"}`);

// Sanity Checks
// 1. Notary Fees
const expectedNotary = 200000 * 0.075; // 15000
const loanAmount = 200000 + expectedNotary - 50000; // 165000

// 2. Monthly Payment (Loan)
// r = 4% / 12 = 0.003333
// n = 240
// PMT = 165000 * 0.003333 / (1 - 1.003333^-240) ~ 1000
// Exact calc:
const r = 4 / 100 / 12;
const n = 20 * 12;
const pmtExclIns = 165000 * r / (1 - Math.pow(1 + r, -n)); // ~999.85

// 3. Insurance
// 0.3% of Initial Capital / 12
const monthlyIns = 165000 * (0.3 / 100 / 12); // 41.25

// 4. Copro + Tax + Maintenance
// Copro 150
// Tax = 1 month rent / 12 = 800/12 = 66.66
// Maint = 1% of 200k / 12 = 2000/12 = 166.66
// Total Charges A Month 1 = 150 + 66.66 + 166.66 = ~383 €

console.log("\n--- Manual Calc Checks ---");
console.log(`Expected Loan Amount: ${loanAmount}`);
console.log(`Expected PMT (excl ins): ${pmtExclIns.toFixed(2)}`);
console.log(`Expected Insurance: ${monthlyIns.toFixed(2)}`);
console.log(`Expected Initial Maint/Charges: ~383.33`);

if (result.patrimoineA > 0 && result.patrimoineB > 0) {
    console.log("✅ Sanity check passed (Positive values)");
}
