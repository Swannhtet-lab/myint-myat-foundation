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
 * Formats Burmese title and subtitle based on filename and item data
 */
export const getItemDisplayDetails = (item) => {
  if (!item) return { title: "", subtitle: "", categoryLabel: "", yearText: "", yearNumber: "" };

  const categoryLabel = categoryLabels[item.category] || "မှတ်တမ်း";
  const rawFilename = item.image
    ? decodeURIComponent(item.image.split("/").pop().replace(/\.[^/.]+$/, ""))
    : "";

  let title = item.title;
  let subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် မှတ်တမ်း`;

  if (rawFilename.includes("နဝမအကြိမ်ပညာသင်ဆုပေးအပ်ပွဲ")) {
    title = "နဝမအကြိမ် ပညာသင်ဆုပေးအပ်ပွဲ";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ပညာသင်ဆု ချီးမြှင့်ခြင်း အခမ်းအနား`;
  } else if (rawFilename.includes("ဖောင်ဒေးရှင်းရုံးခန်းနှင့် စာကြည့်တိုက် ဖွင့်ပွဲ")) {
    title = "ဖောင်ဒေးရှင်းရုံးခန်းနှင့် စာကြည့်တိုက် ဖွင့်ပွဲ";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ရုံးခန်းနှင့် စာကြည့်တိုက် ဖွင့်လှစ်ခြင်း အမှတ်တရ`;
  } else if (rawFilename.includes("စာကြည့်တိုက်ဖွင့်ပွဲ") || rawFilename.includes("စာကြည့်တိုက်ဖွင့်ခြင်း")) {
    title = "စာကြည့်တိုက် ဖွင့်ပွဲအခမ်းအနား";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် စာကြည့်တိုက် ဖွင့်လှစ်ခြင်း အမှတ်တရ`;
  } else if (rawFilename.includes("ကလေးစာဖတ်ခန်း")) {
    title = "ကလေးစာဖတ်ခန်း လှုပ်ရှားမှု";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် စာကြည့်တိုက် ကလေးစာဖတ်ခန်း မှတ်တမ်း`;
  } else if (rawFilename.includes("နာယကကြီး")) {
    title = "နာယကကြီး ဂုဏ်ပြုမှတ်တမ်း";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ဖောင်ဒေးရှင်း နာယကကြီး အမှတ်တရ`;
  } else if (
    rawFilename.includes("ကျောင်းများ-ဖောင်ဒေးရှင်းမှစာအုပ်လှူဒါန်းခြင်း") ||
    rawFilename.includes("ကျောင်းများတွင်စာအုပ်လှူဒါန်းခြင်း")
  ) {
    title = "စာသင်ကျောင်းများသို့ စာအုပ်လှူဒါန်းခြင်း";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် စာဖတ်ရှိန်မြှင့်တင်ရေး စာအုပ်များ ပေးအပ်လှူဒါန်းခြင်း`;
  } else if (rawFilename.includes("စာအုပ်လှူဒါန်းခြင်းမှတ်တမ်းတင်") || rawFilename.includes("မှတ်တမ်းတင်ပုံ")) {
    title = "စာအုပ်လှူဒါန်းခြင်း မှတ်တမ်းတင်ပုံ";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် စာအုပ်စာပေ လှူဒါန်းမှု အမှတ်တရ`;
  } else if (rawFilename.includes("စာအုပ်လှူဒါန်းခြင်း")) {
    title = "စာအုပ်များ လှူဒါန်းခြင်း";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ကျောင်းသူကျောင်းသားများအတွက် စာအုပ်များ လှူဒါန်းခြင်း`;
  } else if (rawFilename.includes("ဖွင့်ပွဲ")) {
    title = "အခမ်းအနား ဖွင့်ပွဲမှတ်တမ်း";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် စာကြည့်တိုက်နှင့် ရုံးခန်း ဖွင့်ပွဲ`;
  } else if (rawFilename.includes("စာကြည့်တိုက်")) {
    title = "စာကြည့်တိုက် မှတ်တမ်း";
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ဖောင်ဒေးရှင်း စာကြည့်တိုက်`;
  } else {
    title = item.title === "ကျောင်းလှုပ်ရှားမှု" ? "ဖောင်ဒေးရှင်း ကျောင်းလှုပ်ရှားမှု" : item.title;
    subtitle = `${toBurmeseNumber(item.year)} ခုနှစ် ${categoryLabel}`;
  }

  return {
    title,
    subtitle,
    categoryLabel,
    yearText: `${toBurmeseNumber(item.year)} ခုနှစ်`,
    yearNumber: item.year,
  };
};
