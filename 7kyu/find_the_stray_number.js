function stray(numbers) {
  let normal;

  if (numbers[0] === numbers[1]) {
    normal = numbers[0];
  } else {
    normal = numbers[0] === numbers[2] ? numbers[0] : numbers[1];
  }

  for (const num of numbers) {
    if (num !== normal) {
      return num;
    }
  }
}

console.log(stray([1, 1, 2]));
console.log(stray([1, 2, 1]));
console.log(stray([2, 1, 1]));