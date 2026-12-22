import { collection } from "./Shop.js";
import Password, { access } from "./Password.js";
import { DROP } from "../components/Header.js";

// These mock items are never included in the public shop search.
const limited = [
  ["هودی اژدهای سرخ", "Red Dragon Hoodie", 1, 1490000, "مشکی", "Black"],
  ["تی‌شرت ماه سرخ", "Red Moon Tee", 0, 810000, "شیری", "Ivory"],
  ["دورس بال‌های خار", "Thorn Wings Crew", 2, 1230000, "قرمز", "Red"],
  ["تی‌شرت جمجمه", "Dragon Skull Tee", 0, 840000, "مشکی", "Black"],
].map(([fa, en, model, price, color, shade], i) => ({
  fa,
  en,
  model,
  price,
  color,
  shade,
  image: `/assets/nego/drop-${i}.webp`,
  id: "limited-" + i,
  stock: [
    [2, 4, 1, 0, 2],
    [0, 2, 4, 1, 0],
    [1, 0, 3, 2, 1],
    [3, 1, 0, 2, 0],
  ][i],
  reviews: [41, 32, 14, 25][i],
  date: 4 - i,
}));
export default function Drop(t, items = limited) {
  if (!access().allowed) return Password(t);
  return collection(t, items, DROP.number);
}
