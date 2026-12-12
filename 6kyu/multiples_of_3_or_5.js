function solution(number) {
  let sumOfMultiples = 0;

  if (number < 0) {
    return 0;
  }

  for (let i = 0; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      sumOfMultiples += i;
    }
  }
  return sumOfMultiples;
}

console.log(solution(10));
console.log(solution(20));
