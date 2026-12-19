function rewardsReport(calculatePoints, ...purchases) {
  const pass = purchases.filter((x) => x > 0);
  const calcreward = pass.map(calculatePoints);
  const totalpoints = calcreward.reduce((x, y) => x + y, 0);
  return {
    points: calcreward,
    totalPoints: totalpoints,
    validPurchases: calcreward.length,
  };
}

const standard = (amount) => amount;
const special = (amount) => (amount >= 50 ? amount * 2 : amount);
const purchases = [-10, 0, -50];
console.log(rewardsReport(standard, ...purchases));
