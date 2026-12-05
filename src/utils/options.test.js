import { addUniqueOptions, parseOptions, validateFavoriteList } from "./options";
import { getRandomOption } from "./randomOption";

describe("option helpers", () => {
  test("parses comma and newline separated values and trims whitespace", () => {
    expect(parseOptions("  Pizza, Sushi\nTacos ,, ")).toEqual(["Pizza", "Sushi", "Tacos"]);
  });

  test("deduplicates case-insensitively against current and incoming values", () => {
    expect(addUniqueOptions(["Tea"], ["tea", "Coffee", "COFFEE"])).toEqual({
      options: ["Tea", "Coffee"],
      added: ["Coffee"],
      duplicates: ["tea", "COFFEE"],
    });
  });

  test("validates favorite lists and returns normalized values", () => {
    expect(validateFavoriteList("  Dinner  ", [" Pizza ", "Sushi "])).toEqual({
      title: "Dinner",
      options: ["Pizza", "Sushi"],
    });
    expect(() => validateFavoriteList("Dinner", ["Pizza"])).toThrow("al menos dos");
    expect(() => validateFavoriteList("Dinner", ["Pizza", "pizza"])).toThrow("repetidas");
    expect(() => validateFavoriteList("", ["Pizza", "Sushi"])).toThrow("nombre");
    expect(() => validateFavoriteList("Dinner", ["x".repeat(81), "Sushi"])).toThrow("80 caracteres");
  });

  test("returns null for an empty random selection and selects by random index", () => {
    expect(getRandomOption([])).toBeNull();
    const randomSpy = jest.spyOn(Math, "random").mockReturnValue(0.75);
    expect(getRandomOption(["A", "B", "C", "D"])).toBe("D");
    randomSpy.mockRestore();
  });
});
