function roundToNext5(n) {
  while (n % 5 !== 0) {
    n++;
  }
  return n;
}

console.log(roundToNext5(0));
console.log(roundToNext5(2));
console.log(roundToNext5(3));
console.log(roundToNext5(12));
console.log(roundToNext5(21));
console.log(roundToNext5(30));
console.log(roundToNext5(-2));
console.log(roundToNext5(-5));
