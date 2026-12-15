function minBoxes(items, largeBoxes, smallBoxes) {
  let remi, result1, result2, result3;
  if (items == 0) {
    return 0;
  }
  if (items / 5 <= largeBoxes && items % 5 == 0) {
    return items / 5;
  } else if (items / 3 <= smallBoxes && items % 3 == 0) {
    return items / 3;
  } else if (largeBoxes == 0) {
    if (items % 3 != 0 || items / 3 <= items) return -1;
    else return items / 3;
  } else if (items - largeBoxes * 5 < items) {
    remi = items - largeBoxes * 5;
    if (remi % 3 == 0 && remi / 3 <= smallBoxes) {
      return largeBoxes + (remi % 3);
    }
  } else if (items - (largeBoxes - 1) * 5 < items) {
    remi = items - (largeBoxes - 1) * 5;
    if (remi % 3 == 0 && remi / 3 <= smallBoxes) {
      return largeBoxes - 1 + (remi % 3);
    }
  } else if (items - (largeBoxes - 2) * 5 < items) {
    remi = items - (largeBoxes - 2) * 5;
    if (remi % 3 == 0 && remi / 3 <= smallBoxes) {
      return largeBoxes - 2 + (remi % 3);
    }
  } else return -1;
}
console.log("999999999999999999999999");

console.log(minBoxes(0, 2, 3));

console.log(minBoxes(15, 3, 5));

console.log(minBoxes(11, 2, 2));

console.log(minBoxes(12, 2, 4));

console.log(minBoxes(14, 3, 3));

console.log(minBoxes(19, 4, 3));

console.log(minBoxes(24, 4, 2));

console.log(minBoxes(25, 2, 6));

console.log(minBoxes(7, 10, 10));

console.log(minBoxes(8, 0, 3));

console.log(minBoxes(30, 3, 6));

console.log(minBoxes(1000000, 199999, 5));
console.log("999999999999999999999999");
// id do my best but i cant solve it
