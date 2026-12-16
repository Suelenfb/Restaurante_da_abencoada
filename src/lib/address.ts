import { SITE } from "@/data/site";

type Address = typeof SITE.address;

/** Endereço em três linhas, usado na seção "Venha nos visitar". */
export function formatAddressLines({ street, district, city, state, zipCode }: Address): string[] {
  return [`${street} — ${district}`, `${city} — ${state}`, `CEP ${zipCode}`];
}

/** Endereço em uma linha, usado no rodapé. */
export function formatAddressInline({ street, district, city, state, zipCode }: Address): string {
  return `${street} - ${district}, ${city} - ${state}, CEP ${zipCode}.`;
}
