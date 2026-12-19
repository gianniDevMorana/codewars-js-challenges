function printerError(s) {
  let errors = 0;
  for (const ch of s) {
    if (ch > "m") {
      errors += 1;
    }
  }
  return `${errors}/${s.length}`;
}
