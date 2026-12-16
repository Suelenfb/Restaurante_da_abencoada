/** Informações institucionais do restaurante. Edite aqui, não nos componentes. */

export const SITE = {
  name: "Restaurante da Abençoada",
  foundedYear: 2016,
  instagramHandle: "@restaurantedaabencoada",
  links: {
    whatsapp: "https://wa.me/5511960130096",
    instagram: "https://www.instagram.com/restaurantedaabencoada/",
    maps: "https://www.google.com/maps/search/?api=1&query=Alameda+Gl%C3%B3ria+445+Vila+Duzzi+S%C3%A3o+Bernardo+do+Campo",
  },
  address: {
    street: "Alameda Glória, 445",
    district: "Vila Duzzi",
    city: "São Bernardo do Campo",
    state: "SP",
    zipCode: "09725-390",
  },
} as const;

export interface OpeningDay {
  day: string;
  /** `null` quando o restaurante está fechado no dia. */
  hours: string | null;
}

export const OPENING_HOURS: readonly OpeningDay[] = [
  { day: "Segunda-feira", hours: "10:55 – 15:00" },
  { day: "Terça-feira", hours: "10:50 – 15:00" },
  { day: "Quarta-feira", hours: "10:55 – 15:00" },
  { day: "Quinta-feira", hours: "10:55 – 15:00" },
  { day: "Sexta-feira", hours: "10:55 – 15:00" },
  { day: "Sábado", hours: "11:00 – 14:30" },
  { day: "Domingo", hours: null },
];
