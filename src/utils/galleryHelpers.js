// Myanmar digit converter
const burmeseDigits = ["၀", "၁", "၂", "၃", "၄", "၅", "၆", "၇", "၈", "၉"];

export const toBurmeseNumber = (num) => {
  if (num === null || num === undefined) return "";
  return String(num).replace(/[0-9]/g, (d) => burmeseDigits[Number(d)]);
};

// Category metadata
export const CATEGORIES = [
  { id: "all", name: "ဓာတ်ပုံ အားလုံး", labelEn: "All Photos" },
  { id: "donations", name: "ဗလာစာအုပ်များ လှူဒါန်းထောက်ပံ့မှု", labelEn: "Book Donations" },
  { id: "schoolarship", name: "တက္ကသိုလ်အဆင့် ပညာသင်ဆု", labelEn: "Scholarships" },
  { id: "library", name: "စာကြည့်တိုက်", labelEn: "Library" },
  { id: "other_activities", name: "အခြားဆောင်ရွက်ချက်များ", labelEn: "Other Activities" },
  { id: "gathering", name: "တွေ့ဆုံပွဲ", labelEn: "Gatherings" },
  { id: "fund_donation", name: "စေတနာရှင်များ၏ ဖောင်ဒေးရှင်းနှင့် စာကြည့်တိုက်သို့ လှူ ဒါန်းမှူ", labelEn: "Donations to Library" },
];

export const ALLOWED_CATEGORIES = [
  "all",
  "donations",
  "schoolarship",
  "library",
  "other_activities",
  "gathering",
  "fund_donation",
];

export const categoryLabels = {
  donations: "ဗလာစာအုပ်များ လှူဒါန်းထောက်ပံ့မှု",
  schoolarship: "တက္ကသိုလ်အဆင့် ပညာသင်ဆု",
  library: "စာကြည့်တိုက်",
  other_activities: "အခြားဆောင်ရွက်ချက်များ",
  gathering: "တွေ့ဆုံပွဲ",
  fund_donation: "စေတနာရှင်များ၏ ဖောင်ဒေးရှင်းနှင့် စာကြည့်တိုက်သို့ လှူ ဒါန်းမှူ",
  // Burmese keys support
  "ဗလာစာအုပ်များ လှူဒါန်းထောက်ပံ့မှု": "ဗလာစာအုပ်များ လှူဒါန်းထောက်ပံ့မှု",
  "တက္ကသိုလ်အဆင့် ပညာသင်ဆု": "တက္ကသိုလ်အဆင့် ပညာသင်ဆု",
  "စာကြည့်တိုက်": "စာကြည့်တိုက်",
  "အခြားဆောင်ရွက်ချက်များ": "အခြားဆောင်ရွက်ချက်များ",
  "တွေ့ဆုံပွဲ": "တွေ့ဆုံပွဲ",
  "စေတနာရှင်များ၏ ဖောင်ဒေးရှင်းနှင့် စာကြည့်တိုက်သို့ လှူ ဒါန်းမှူ": "စေတနာရှင်များ၏ ဖောင်ဒေးရှင်းနှင့် စာကြည့်တိုက်သို့ လှူ ဒါန်းမှူ",
};

/**
 * Reads Burmese title, subtitle, and description directly from item data in data.json
 */
export const getItemDisplayDetails = (item) => {
  if (!item) return { title: "", subtitle: "", description: "", categoryLabel: "", yearText: "", yearNumber: "" };

  const categoryLabel = categoryLabels[item.category] || "မှတ်တမ်း";
  const title = item.title || categoryLabel;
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
