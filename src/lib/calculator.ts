import type { CalculationInput } from "./schema";

export interface MonthlyData {
    month: number;
    year: number;
    // Scenario A
    capitalRestantDu: number;
    valeurBien: number;
    epargneCumuleeA: number;
    patrimoineA: number;

    // Scenario B
    capitalPlaceB: number;
    patrimoineB: number;
}

export interface SimulationResult {
    patrimoineA: number;
    patrimoineB: number;
    difference: number;
    betterOption: "ACHAT" | "LOCATION";
    breakEvenYear: number | null;
    monthlyData: MonthlyData[];
}

export function calculateSimulation(data: CalculationInput): SimulationResult {
    // Destructure inputs
    const {
        prixBien,
        apport,
        dureeCredit,
        tauxCredit,
        loyerMensuel,
        horizon,
        rendementEpargne,
        valorisationImmo,
        inflationLoyer,
        chargesCoproMensuel,
        fraisNotairePct,
        // fraisAgencePct,
        entretienAnnuelPct,
        taxeFonciereMois,
        assuranceEmprunteurPct,
    } = data;

    // Derived inputs & assumptions using explicit inputs if available (schema defaults handle fallback)
    const fraisNotaire = prixBien * (fraisNotairePct / 100);
    // const fraisAgence = prixBien * (fraisAgencePct / 100); 

    // Credit Calculation
    const montantEmprunt = Math.max(0, prixBien + fraisNotaire - apport);

    // Monthly rate
    const tauxMensuel = tauxCredit / 100 / 12;
    const tauxAssuranceMensuel = assuranceEmprunteurPct / 100 / 12; // Applied to initial capital usually
    const nbMensualites = dureeCredit * 12;

    // Mensualite formula: M = P * r / (1 - (1+r)^-n)
    let mensualiteCreditHorsAssurance = 0;
    if (tauxMensuel > 0 && montantEmprunt > 0) {
        mensualiteCreditHorsAssurance = montantEmprunt * tauxMensuel / (1 - Math.pow(1 + tauxMensuel, -nbMensualites));
    } else if (montantEmprunt > 0) {
        mensualiteCreditHorsAssurance = montantEmprunt / nbMensualites;
    }

    // Insurance is usually constant on initial capital in France (standard contracts)
    const mensualiteAssurance = montantEmprunt * tauxAssuranceMensuel;
    const mensualiteCredit = mensualiteCreditHorsAssurance + mensualiteAssurance;

    // Initial States
    let capitalRestantDu = montantEmprunt;
    let valeurBien = prixBien;
    let epargneA = 0; // Savings in Scenario A (if A cheaper than B)
    let capitalB = apport;

    // Monthly Evolution
    const monthlyResults: MonthlyData[] = [];

    const inflationLoyerMensuel = Math.pow(1 + inflationLoyer / 100, 1 / 12) - 1;
    const rendementEpargneMensuel = Math.pow(1 + rendementEpargne / 100, 1 / 12) - 1;
    const valorisationImmoMensuel = Math.pow(1 + valorisationImmo / 100, 1 / 12) - 1;

    let currentLoyer = loyerMensuel;

    // Charges Scenario A
    // Taxe Fonciere: Input is in "Months of Rent Equiv" (at t0).
    // This value then inflates like rent? Or linearly?
    // Let's say it inflates with inflation charges (same as rent for now).
    const taxeFonciereAnnuelleInitial = loyerMensuel * taxeFonciereMois;
    const entretienAnnuelInitial = prixBien * (entretienAnnuelPct / 100);
    const chargesCoproAnnuellesInitial = chargesCoproMensuel * 12;

    const initialYearlyCharges = taxeFonciereAnnuelleInitial + entretienAnnuelInitial + chargesCoproAnnuellesInitial;

    let currentMonthlyChargesA = initialYearlyCharges / 12;
    const inflationCharges = inflationLoyerMensuel;

    for (let m = 1; m <= horizon * 12; m++) {
        // ... loop body needs update to use explicit calculated charges

        // 1. Evolve Macro Environment
        currentLoyer *= (1 + inflationLoyerMensuel);
        valeurBien *= (1 + valorisationImmoMensuel);
        currentMonthlyChargesA *= (1 + inflationCharges);

        // 2. Scenario A Steps
        // Interest part is on remaining capital
        const interest = capitalRestantDu * tauxMensuel;
        const amortization = mensualiteCreditHorsAssurance - interest;

        // Decrease debt (only if loan active)
        if (m <= nbMensualites) {
            capitalRestantDu -= amortization;
            if (capitalRestantDu < 0) capitalRestantDu = 0;
        } else {
            capitalRestantDu = 0;
        }

        const coutA = (m <= nbMensualites ? mensualiteCredit : 0) + currentMonthlyChargesA;
        const coutB = currentLoyer;

        // 3. Differential Budgeting
        const budgetMensuel = Math.max(coutA, coutB);

        // Savings A (if A cheaper)
        const surplusA = budgetMensuel - coutA;
        epargneA = epargneA * (1 + rendementEpargneMensuel) + surplusA;

        // Savings B (if B cheaper)
        const surplusB = budgetMensuel - coutB;
        capitalB = capitalB * (1 + rendementEpargneMensuel) + surplusB;

        // 4. Record State
        const patrimoineA = valeurBien - capitalRestantDu + epargneA;
        const patrimoineB = capitalB;

        monthlyResults.push({
            month: m,
            year: Math.ceil(m / 12),
            capitalRestantDu,
            valeurBien,
            epargneCumuleeA: epargneA,
            patrimoineA,
            capitalPlaceB: capitalB,
            patrimoineB,
        });
    }


    const final = monthlyResults[monthlyResults.length - 1];

    // Calculate Break Even Year
    // We look for the point where A > B (or B > A) permanently or crosses.
    // Simple view: Find first year where A > B (if A is better at end)
    let breakEvenYear: number | null = null;

    // If at end A > B (Buy is Better), we want to know when it started being better
    if (final.patrimoineA > final.patrimoineB) {
        const crossMonth = monthlyResults.find(m => m.patrimoineA >= m.patrimoineB);
        if (crossMonth) breakEvenYear = crossMonth.year;
    }
    // If at end B > A (Rent is Better), maybe it was always better? Or maybe A started better?
    // Usually Rent starts better (no fees), so if Rent wins at end, it likely won all along.
    // But if A wins, it starts loser then catches up.

    return {
        patrimoineA: Math.round(final.patrimoineA),
        patrimoineB: Math.round(final.patrimoineB),
        difference: Math.round(Math.abs(final.patrimoineA - final.patrimoineB)),
        betterOption: final.patrimoineA >= final.patrimoineB ? "ACHAT" : "LOCATION",
        breakEvenYear,
        monthlyData: monthlyResults,
    };
}
