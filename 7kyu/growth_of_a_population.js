function nbYear(p0, percent, aug, p) {
  let years = 0;
  let pEveryYear = p0;

  while (pEveryYear < p) {
    pEveryYear = Math.floor(pEveryYear + pEveryYear * (percent / 100) + aug);
    years += 1;
  }
  return years;
}
