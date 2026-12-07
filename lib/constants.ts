export const COMPANY = {
  name: "Kumusha Drive",
  tagline: "ARRIVE WITH COMFORT. TRAVEL KUMUSHA IN STYLE.",
  phone: "+263 71 974 8110",
  phoneAlt: "",
  email: "bookings@kumushadrive.co.zw",
  city: "Harare, Zimbabwe",
  address: "Samora Machel Avenue, Harare, Zimbabwe",
  whatsapp: "263719748110",
} as const;

export const ZWL_PER_USD = 34.5;

export const CATEGORY_LABELS: Record<string, string> = {
  sedan: "Sedan",
  suv: "SUV",
  hatchback: "Hatchback",
  pickup: "Pickup",
  minibus: "Minibus",
};

export const RENTAL_TYPES = [
  { id: "daily", label: "Daily Rental" },
  { id: "monthly", label: "Monthly Rental" },
  { id: "longterm", label: "Long Term" },
] as const;

export const MONTHLY_MULTIPLIER = 0.85;
export const LONGTERM_MULTIPLIER = 0.7;
