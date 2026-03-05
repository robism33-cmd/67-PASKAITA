// calculateFinalGrade.test.js
const { calculateFinalGrade } = require("./calculateFinalGrade");

describe("calculateFinalGrade", () => {
  test("teisingai apskaičiuoja galutinį balą (70/30)", () => {
    // 80*0.7 + 60*0.3 = 56 + 18 = 74
    expect(calculateFinalGrade(80, 60)).toBe(74);
  });

  test("rezultatas suapvalinamas su Math.round (aukštyn)", () => {
    // 41*0.7 + 100*0.3 = 28.7 + 30 = 58.7 -> 59
    expect(calculateFinalGrade(41, 100)).toBe(59);
  });

  test("rezultatas suapvalinamas su Math.round (žemyn)", () => {
    // 40*0.7 + 50*0.3 = 28 + 15 = 43 -> 43 (tiksliai)
    // parinkim su .4: 41*0.7 + 50*0.3 = 28.7 + 15 = 43.7 -> 44 (aukštyn)
    // geriau .2 žemyn: 42*0.7 + 40*0.3 = 29.4 + 12 = 41.4 -> 41
    expect(calculateFinalGrade(42, 40)).toBe(41);
  });

  test("grąžina 0 jei examScore < 40 (nepriklausomai nuo homeworkScore)", () => {
    expect(calculateFinalGrade(39, 100)).toBe(0);
  });

  test("NEgrąžina 0 kai examScore yra lygiai 40 (skaičiuoja normaliai)", () => {
    // 40*0.7 + 100*0.3 = 28 + 30 = 58
    expect(calculateFinalGrade(40, 100)).toBe(58);
  });

  test("meta klaidą jei balai < 0", () => {
    expect(() => calculateFinalGrade(-1, 50)).toThrow(
      "Balai turi buti tarp 0 ir 100"
    );
    expect(() => calculateFinalGrade(50, -1)).toThrow(
      "Balai turi buti tarp 0 ir 100"
    );
  });

  test("meta klaidą jei balai > 100", () => {
    expect(() => calculateFinalGrade(101, 50)).toThrow(
      "Balai turi buti tarp 0 ir 100"
    );
    expect(() => calculateFinalGrade(50, 101)).toThrow(
      "Balai turi buti tarp 0 ir 100"
    );
  });
});
