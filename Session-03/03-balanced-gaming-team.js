function findBalancedTeam(levels, teamSize) {
  if (teamSize < 2 || teamSize > levels.length) {
    return null;
  }
  const sortlevels = levels.toSorted((a, b) => a - b);

  const teams = [];
  let i = 0;
  while (i < sortlevels.length / 2 + 1) {
    const team = [];
    for (let j = i; j < teamSize + i; j++) {
      team.push(sortlevels[j]);
    }
    teams.push(team);
    i++;
  }
  //console.log(teams);
  const total = (x, y) => x + y;
  const gap = (x, y) => x - y;
  const result = [];
  for (let i = 0; i < teams.length; i++) {
    const calctotal = teams[i].reduce((x, y) => x + y, 0);
    const calcgap = teams[i][teamSize - 1] - teams[i][0];
    result.push({ team: teams[i], difference: calcgap, total: calctotal });
  }

  const sortresult = result.toSorted((a, b) => a.difference - b.difference);

  const smallestdiff = sortresult[0].difference;
  // console.log(smallestdiff);
  const final = sortresult.filter((x) => x.difference == smallestdiff);
  // console.log(\ final);
  if (final.length == 1) {
    return final;
  } else {
    const finalresult = final.toSorted((a, b) => b.total - a.total);

    return finalresult[0];
  }
}
console.log("********************************");
// const levels = [91, 54, 70, 90, 55, 100, 56, 92];
// const teamSize = 3;
console.log(findBalancedTeam([91, 54, 70, 90, 55, 100, 56, 92], 3));
console.log(findBalancedTeam([10, 12, 50, 52], 2));
console.log(findBalancedTeam([30, 10, 20], 3));
console.log(findBalancedTeam([70, 80], 3));
console.log(findBalancedTeam([80, 95, 80, 100, 80], 3));
