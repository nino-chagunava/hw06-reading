
// კითხვის ერთი კვირა

let sum = 0;
let bigDays = 0;
let readingDays = 0;


for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  // დასვენების დღ
  if (day === 4) {
    continue;
  }

  sum += pages;
  readingDays++;


  if (pages > 13) {
    bigDays++;
  }

  console.log(`დღე ${day}: ${pages} გვერდი`);
}

// საშუალო
const average = sum / readingDays;

console.log("სულ წაკითხული გვერდები:", sum);
console.log("13-ზე მეტი გვერდის წაკითხვის დღეები:", bigDays);
console.log("საშუალო დღიური რაოდენობა:", average);

// 200-გვერდიანი წიგნი
let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15;
  bookDays++;
}

console.log("წიგნის დასრულებისთვის საჭირო დღეები:", bookDays);
console.log("სულ წაკითხული გვერდები:", bookPages);
