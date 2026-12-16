import { describe, expect, it } from "vitest";
import { OPENING_HOURS, SITE } from "./site";

describe("dados do site", () => {
  it("informa os sete dias da semana, com domingo fechado", () => {
    expect(OPENING_HOURS).toHaveLength(7);
    expect(OPENING_HOURS.at(-1)).toEqual({ day: "Domingo", hours: null });
  });

  it("usa links seguros (https) para os contatos", () => {
    for (const url of Object.values(SITE.links)) {
      expect(url.startsWith("https://")).toBe(true);
    }
  });
});
