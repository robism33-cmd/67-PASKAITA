/**********************************************************************
 *
 *  Funkcija calculateFinalGrade apskaičiuoja galutinį pažymį.
 *
 *  Funkcija priima 2 parametrus:
 *
 *  1. examScore (number)     – egzamino balas (0-100)
 *  2. homeworkScore (number) – namų darbų balas (0-100)
 *
 *
 *  Skaičiavimo formulė:
 *
 *  finalGrade =
 *  examScore * 0.7 +
 *  homeworkScore * 0.3
 *
 *
 *  JŪSŲ UŽDUOTIS:
 *
 *  • Parašyti bent 5 UNIT testus šiai funkcijai
 *
 *  Testuose turite patikrinti:
 *
 *  • Ar teisingai apskaičiuojamas galutinis balas
 *  • Ar rezultatas suapvalinamas (Math.round)
 *  • Ar grąžinama 0 jei examScore < 40
 *  • Ar metama klaida jei balai < 0
 *  • Ar metama klaida jei balai > 100
 *
 **********************************************************************/

function calculateFinalGrade(examScore, homeworkScore) {
  if (
    examScore < 0 ||
    examScore > 100 ||
    homeworkScore < 0 ||
    homeworkScore > 100
  ) {
    throw new Error("Balai turi buti tarp 0 ir 100");
  }

  if (examScore < 40) {
    return 0;
  }

  const result = examScore * 0.7 + homeworkScore * 0.3;

  return Math.round(result);
}

module.exports = {
  calculateFinalGrade,
};
