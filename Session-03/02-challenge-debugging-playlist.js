function createPlaylist(durations, maxDuration = 20) {
  const sorted = durations;
  sotred1 = sorted.toSorted((a, b) => a - b);
  const selected = sotred1.filter((duration) => duration <= maxDuration);
  const totalMinutes = selected.reduce((total, duration) => {
    return total + duration;
  }, 0);
  return { selected, totalMinutes };
}
const durations = [12, 4, 20, 9, 25, 4];
console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
console.log(createPlaylist(durations));
console.log(durations);

console.log(createPlaylist([10, 2, 5, 30], 10));

console.log(createPlaylist([25, 30, 40], 20));

console.log(createPlaylist([8, 8, 8], 8));

console.log(createPlaylist([]));

console.log(createPlaylist([100, 5, 20, 3]));
