export interface FormField {
    id: string;
    placeholder: string;
    type: string;
    required: boolean;
    options?: (string | { label: string; value: string; flag?: string })[];
}

export const countries = [
    { label: "Tunisie", value: "Tunisie", flag: "🇹🇳" },
    { label: "France", value: "France", flag: "🇫🇷" },
    { label: "Belgique", value: "Belgique", flag: "🇧🇪" },
    { label: "Suisse", value: "Suisse", flag: "🇨🇭" },
    { label: "Canada", value: "Canada", flag: "🇨🇦" },
    { label: "Algérie", value: "Algérie", flag: "🇩🇿" },
    { label: "Maroc", value: "Maroc", flag: "🇲🇦" },
    { label: "Luxembourg", value: "Luxembourg", flag: "🇱🇺" },
    { label: "États-Unis", value: "États-Unis", flag: "🇺🇸" },
    { label: "Allemagne", value: "Allemagne", flag: "🇩🇪" },
    { label: "Espagne", value: "Espagne", flag: "🇪🇸" },
    { label: "Italie", value: "Italie", flag: "🇮🇹" },
    { label: "Royaume-Uni", value: "Royaume-Uni", flag: "🇬🇧" },
    { label: "Sénégal", value: "Sénégal", flag: "🇸🇳" },
    { label: "Côte d'Ivoire", value: "Côte d'Ivoire", flag: "🇨🇮" },
    { label: "Cameroun", value: "Cameroun", flag: "🇨🇲" }
];

export const formFields: FormField[] = [
    { id: "name", placeholder: "Nom / Prénom", type: "text", required: true },
    { id: "email", placeholder: "Email", type: "email", required: true },
    { id: "telephone", placeholder: "Téléphone", type: "phone", required: false },
    { id: "address", placeholder: "Adresse complète", type: "text", required: false },
    { id: "ville", placeholder: "Ville", type: "text", required: false },
    { id: "codepostale", placeholder: "Code postale", type: "text", required: false },
    { id: "company", placeholder: "Société", type: "text", required: true },
    { id: "country", placeholder: "Pays", type: "select", required: false, options: countries },
    { id: "vat", placeholder: "Numéro de TVA intracommunautaire", type: "text", required: false },
];