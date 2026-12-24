import { describe, expect, it } from "vitest";
import {
  cardTargetLanguage,
  cardTargetOptions,
  cardTargetOverride,
  targetLangLabel,
} from "../lang";

describe("card target language", () => {
  it("uses the saved language until the card picks another", () => {
    expect(cardTargetLanguage("zh", null)).toBe("zh");
    expect(cardTargetLanguage("zh", "")).toBe("zh");
    expect(cardTargetLanguage("zh", "en")).toBe("en");
  });

  it("clears the override when the saved language is picked again", () => {
    expect(cardTargetOverride("zh", "en")).toBe("en");
    expect(cardTargetOverride("zh", "zh")).toBeNull();
  });

  it("keeps a saved alias selectable next to the catalog", () => {
    expect(targetLangLabel("zh")).toBe("中文（简体）");
    const options = cardTargetOptions(["zh", "en"]);
    expect(options[0]).toEqual({ code: "zh", label: "中文（简体）" });
    expect(options.filter((lang) => lang.code === "en")).toHaveLength(1);
    expect(options.filter((lang) => lang.code === "zh-CN")).toHaveLength(1);
  });
});
