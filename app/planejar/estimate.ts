export function estimateMenu(kind: string, n: number, hours = 4, meal = false) {
  const perPerson = meal
    ? { savory: [5, 7], sweet: [2, 3] }
    : kind === "formatura"
      ? { savory: [10, 14], sweet: [3, 4] }
      : kind === "coffee"
        ? { savory: [6, 10], sweet: [1, 2] }
        : { savory: [8, 12], sweet: [3, 5] };
  const longEvent = hours > 4 && !meal ? 2 : 0;
  const savory = [(perPerson.savory[0] + longEvent) * n, (perPerson.savory[1] + longEvent) * n];
  const sweet = [perPerson.sweet[0] * n, perPerson.sweet[1] * n];
  return { savory, sweet };
}

export function guestCount(value: string | number | undefined, fallback = 60) {
  const count = Number(value);
  return Number.isInteger(count) && count >= 1 && count <= 2000 ? count : fallback;
}
