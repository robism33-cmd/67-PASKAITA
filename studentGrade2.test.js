const { calculateFinalGrade } = require("./studentGrade.js");
describe("calculateFinalGrade", () => {
  test("Ar teisingai apskaičiuojamas galutinis balas", () => {
    expect(calculateFinalGrade(70, 70)).toBe(70);
  });
  test("Ar rezultatas suapvalinamas (Math.round)", () => {
    expect(calculateFinalGrade(85.52, 95.42)).toBe(88.5);
  });
  test("Ar grąžinama 0 jei examScore < 40", () => {
    expect(calculateFinalGrade(35, 90)).toBe(88.5);
  });
  test("Ar metama klaida jei balai < 0", () => {
    expect(calculateFinalGrade(-35, -90)).toThrow("Neigiami balai");
  });
  test("Ar metama klaida jei balai > 100", () => {
    expect(calculateFinalGrade(120, 250)).toThrow("Balai virsyja 100 ");
  });
});
