// data/pricingData.ts

export interface Feature {
    id: string;
    text: string;
}

export interface IdealItem {
    id: string;
    text: string;
}

export interface PricingOption {
    id: string;
    tag: string;
    title: string;
    icon: "monitor" | "key";
    features: Feature[];
    idealItems: IdealItem[];
    price: string;
    secondaryPrice: string;
    secondaryNote: string;
    secondaryNoteGrey: boolean;
    discountLabel: string;
    ctaLabel: string;
    ctaItalic: string;
    accentColor: "blue" | "gold";
    rightPanel: {
        label: string;
        desc: string;
        features: { text: string; color: "gold" | "teal" }[];
    };
}

export interface TVACondition {
    id: string;
    description: string;
    detail: string;
}

// ===== DONNÉES EXISTANTES =====
export const pricingOptions: PricingOption[] = [
    {
        id: "location",
        tag: "Option 1 – STRAKON en location (3 mois)",
        title: "Lancez vos projets immédiatement",
        icon: "monitor",
        features: [
            { id: "1", text: "Licence STRAKON complète" },
            { id: "2", text: "Accès <strong>3 mois</strong> immédiat" },
            { id: "3", text: "Support technique" }
        ],
        idealItems: [
            { id: "1", text: "Tester sur un projet concret" },
            { id: "2", text: "Former votre équipe" },
            { id: "3", text: "Répondre vite à une opportunité" }
        ],
        price: "1 100",
        secondaryPrice: "1 100 € HT",
        secondaryNote: "(TVA au preneur)",
        secondaryNoteGrey: true,
        discountLabel: "",
        ctaLabel: "Choisir location 3 mois",
        ctaItalic: "Je choisis",
        accentColor: "blue",
        rightPanel: {
            label: "TVA au preneur :",
            desc: "Licence STRAKON complète",
            features: [
                { text: "Accès 3 mois immédiat", color: "teal" },
                { text: "Support technique", color: "teal" }
            ]
        }
    },
    {
        id: "definitive",
        tag: "Option 2 – Licence STRAKON définitive",
        title: "Investissez durablement dans votre performance",
        icon: "key",
        features: [
            { id: "1", text: "Licence STRAKON définitive" },
            { id: "2", text: "6 mois de maintenance OFFERTS" },
            { id: "3", text: "Support premium" }
        ],
        idealItems: [
            { id: "1", text: "Standardiser vos méthodes" },
            { id: "2", text: "Booster votre productivité" }
        ],
        price: "5 900",
        secondaryPrice: "5 310 € HT",
        secondaryNote: "-10% DU PRIX CATALOGUE",
        secondaryNoteGrey: false,
        discountLabel: "-10% DU PRIX CATALOGUE",
        ctaLabel: "la licence définitive",
        ctaItalic: "Je choisis",
        accentColor: "gold",
        rightPanel: {
            label: "TVA au preneur :",
            desc: "Licence STRAKON définitive",
            features: [
                { text: "6 mois de maintenance OFFERTS", color: "gold" },
                { text: "Support premium", color: "gold" }
            ]
        }
    }
];

export const tvaConditions: TVACondition[] = [
    {
        id: "ext",
        description: "Entreprises disposant d'un numéro de TVA intracommunautaire valide hors Luxembourg :",
        detail: "Facturation sans TVA (autoliquidation)."
    },
    {
        id: "lux",
        description: "Entreprises basées au Luxembourg ou sans numéro de TVA intracommunautaire valide :",
        detail: "TVA luxembourgeoise de 17%."
    }
];