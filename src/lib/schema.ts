import { z } from "zod";

export const CALCULATION_DEFAULTS = {
    assurance_emprunteur_pct: 0.3,
    frais_notaire_pct: 7.5, // Ancien
    frais_agence_pct: 5,
    entretien_annuel_pct: 1,
    taxe_fonciere_mois: 1, // Equiv to 1 month rent often, usage logic separate
    rendement_etf_pct: 7,
    frais_etf_pct: 0.5, // Often <0.5 but conservative
    inflation_loyer_pct: 1.5,
    valorisation_immo_pct: 2,
};

export const formSchema = z.object({
    // Mode Simple
    prixBien: z.number().min(1000, "Prix trop bas").max(10000000, "Prix trop haut").default(250000),
    apport: z.number().min(0, "Mise de fonds positive").default(50000),
    dureeCredit: z.number().min(2, "Minimum 2 ans").max(30, "Maximum 30 ans").default(20),
    tauxCredit: z.number().min(0).max(10, "Taux réaliste svp").default(3.8),
    loyerMensuel: z.number().min(100).default(900),
    horizon: z.number().min(2).max(40).default(15),

    // Mode Avancé - Frais et Charges
    chargesCoproMensuel: z.number().min(0, "Positif").default(150),
    fraisNotairePct: z.number().min(0).max(20).default(CALCULATION_DEFAULTS.frais_notaire_pct),
    fraisAgencePct: z.number().min(0).max(20).default(CALCULATION_DEFAULTS.frais_agence_pct),
    entretienAnnuelPct: z.number().min(0).max(5).default(CALCULATION_DEFAULTS.entretien_annuel_pct),
    taxeFonciereMois: z.number().min(0).default(CALCULATION_DEFAULTS.taxe_fonciere_mois), // in months of rent eq
    assuranceEmprunteurPct: z.number().min(0).max(2).default(CALCULATION_DEFAULTS.assurance_emprunteur_pct),

    // Mode Avancé - Hypothèses
    rendementEpargne: z.number().min(0, "Positif").max(15, "Soyons réalistes (<15%)").default(CALCULATION_DEFAULTS.rendement_etf_pct),
    valorisationImmo: z.number().min(-5).max(10, "Soyons réalistes (<10%)").default(CALCULATION_DEFAULTS.valorisation_immo_pct),
    inflationLoyer: z.number().min(0).max(10).default(CALCULATION_DEFAULTS.inflation_loyer_pct),
});

export type CalculationInput = z.infer<typeof formSchema>;
