// console.log(classifyPlayer("85", 5, true)); //Qualified
// console.log(classifyPlayer("0", 2, false)); //Eliminated
// console.log(classifyPlayer("55", 3, false)); //Qualified
// console.log(classifyPlayer("101", 5, false)); //Qualified
// console.log(classifyPlayer("95", 5, false)); //Qualified

// function classifyPlayer(pointsText, solved, hasBonus) {
//   const points = Number(pointsText);
//   if (points < 0 && points > 100) return null; 1) //here must be or instead of and because thre is no number that is less than 0 and greater than 100 at the same time
//   let bonus = 0;
//   if (hasBonus) {
//     let bonus = 5;//6)here must remove a let
//   }
//   const total = pointsText + bonus;//2)here must be points instead of pointsText because pointsText is a string and bonus is a number so the result will be a string instead of a number
//   if (total >= 60 || solved >= 3) {3)here must be && instead of || because the player must have both total points greater than or equal to 90 and solved all 5 problems to be a finalist
//     return "Qualified";
//   }
//   if (total >= 90 && solved === 5) { 4)this if must be before the previous if because if the previous if is true then this if will never be checked and the player will be classified as qualified instead of finalist
//
//     return "Finalist";
//   }
//   console.log("Eliminated");5)here must be return instead of console.log because the function must return a value instead of printing it to the console
// }

function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);
  if (points < 0 || points > 100) return null;
  let bonus = 0;
  if (hasBonus) {
    bonus = 5;
  }
  const total = points + bonus;

  if (total >= 90 && solved === 5) {
    return "Finalist";
  }
  if (total >= 60 && solved >= 3) {
    return "Qualified";
  }
  return "Eliminated";
}
console.log("-------------------------");
console.log(classifyPlayer("85", 5, true));
console.log(classifyPlayer("85", 5, false));
console.log(classifyPlayer("55", 3, true));
console.log(classifyPlayer("55", 3, false));
console.log(classifyPlayer("90", 4, false));
console.log(classifyPlayer("95", 2, false));
console.log(classifyPlayer("100", 5, true));
console.log(classifyPlayer("0", 0, false));
console.log(classifyPlayer("-1", 5, true));
console.log(classifyPlayer("101", 5, false));
