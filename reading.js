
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

  console.log(`Day ${day}: ${pages} pages`);
}

// საშუალო
const average = sum / readingDays;

console.log("Total pages:", sum);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages per reading day:", average);

// 200-გვერდიანი წიგნი
let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15;
  bookDays++;
}

console.log("Days to finish a 200-page book:", bookDays);
console.log("Pages read:", bookPages);
