var number = function (busStops) {
  let passengers = 0;
  for (const [on, off] of busStops) {
    passengers += on - off;
  }
  return passengers;
};
