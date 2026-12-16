import { describe, expect, it } from "vitest";
import { SITE } from "@/data/site";
import { formatAddressInline, formatAddressLines } from "./address";

describe("endereço do restaurante", () => {
  it("monta as três linhas da seção de visita", () => {
    expect(formatAddressLines(SITE.address)).toEqual([
      "Alameda Glória, 445 — Vila Duzzi",
      "São Bernardo do Campo — SP",
      "CEP 09725-390",
    ]);
  });

  it("monta o endereço em uma linha para o rodapé", () => {
    expect(formatAddressInline(SITE.address)).toBe(
      "Alameda Glória, 445 - Vila Duzzi, São Bernardo do Campo - SP, CEP 09725-390.",
    );
  });
});
