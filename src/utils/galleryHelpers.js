// Myanmar digit converter
const burmeseDigits = ["၀", "၁", "၂", "၃", "၄", "၅", "၆", "၇", "၈", "၉"];

export const toBurmeseNumber = (num) => {
  if (num === null || num === undefined) return "";
  return String(num).replace(/[0-9]/g, (d) => burmeseDigits[Number(d)]);
};

// Category metadata (Graduates is strictly removed!)
export const CATEGORIES = [
  { id: "all", name: "ဓာတ်ပုံ အားလုံး", labelEn: "All Photos" },
  { id: "donations", name: "လှူဒါန်းမှုများ", labelEn: "Donations" },
  { id: "schoolarship", name: "ပညာသင်ဆု ချီးမြှင့်ခြင်း", labelEn: "Scholarships" },
  { id: "library", name: "စာကြည့်တိုက်", labelEn: "Library" },
];

export const ALLOWED_CATEGORIES = ["all", "donations", "schoolarship", "library"];

export const categoryLabels = {
  donations: "လှူဒါန်းမှုများ",
  schoolarship: "ပညာသင်ဆု",
  library: "စာကြည့်တိုက်",
};

/**
 * Reads Burmese title, subtitle, and description directly from item data in data.json
 */


export const getItemDisplayDetails = (item) => {
  if (!item) return { title: "", subtitle: "", description: "", categoryLabel: "", yearText: "", yearNumber: "" };

  const categoryLabel = categoryLabels[item.category] || "မှတ်တမ်း";
  const title = item.title || "မှတ်တမ်း";
  const subtitle = item.description || item.subtitle || `${toBurmeseNumber(item.year)} ခုနှစ် ${categoryLabel}`;

  return {
    title,
    subtitle,
    description: subtitle,
    categoryLabel,
    yearText: `${toBurmeseNumber(item.year)} ခုနှစ်`,
    yearNumber: item.year,
  };
};
