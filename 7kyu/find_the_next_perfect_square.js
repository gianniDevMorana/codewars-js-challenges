function findNextSquare(sq) {
  const root = Math.sqrt(sq);

  if (!Number.isInteger(root)) {
    return -1;
  }

  return (root + 1) ** 2;
  
}

console.log(findNextSquare(121));
console.log(findNextSquare(625));
console.log(findNextSquare(319225));
console.log(findNextSquare(15241383936));