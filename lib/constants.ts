export const COMPANY = {
  name: "Kumusha Drive",
  tagline: "ARRIVE WITH COMFORT. TRAVEL KUMUSHA IN STYLE.",
  phone: "+263 78 123 4567",
  phoneAlt: "+263 77 456 7890",
  email: "bookings@kumushadrive.co.zw",
  city: "Harare, Zimbabwe",
  address: "Samora Machel Avenue, Harare, Zimbabwe",
  whatsapp: "263781234567",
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
