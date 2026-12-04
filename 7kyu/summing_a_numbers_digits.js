function sumDigits(number) {
  const arr = Math.abs(number).toString().split("");
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += Number(arr[i]);
  }
  return sum;
}

console.log(sumDigits(10));
console.log(sumDigits(99));
console.log(sumDigits(-32));

