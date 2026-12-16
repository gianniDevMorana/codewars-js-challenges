function getSum(a, b) {
  const array = Array(a, b);

  function compareFn(a, b){
    return a - b;
  }

  array.sort(compareFn);

  let sum = 0;

  for (let i = array[0]; i <= array[1]; i++){
    sum += i;
  }
  return sum;
}

console.log(getSum(1, 0));
console.log(getSum(1, 2));
console.log(getSum(0, 1));
console.log(getSum(1, 1));
console.log(getSum(-1, 0));
console.log(getSum(-1, 2));