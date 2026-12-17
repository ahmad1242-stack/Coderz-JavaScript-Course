function bestStudySession(durations, availableTime) {
  let items = [];
  if (durations.length === 0) {
    return null;
  }
  let compare = availableTime;
  for (let i = 0; i < durations.length; i++) {
    if (compare > durations[i]) compare = durations[i];
  }
  if (compare == availableTime) {
    return null;
  }
  for (let i = 0; i < durations.length; i++) {
    let index = [];
    let time = 0;
    let count = 0;
    for (let j = i; j < durations.length; j++) {
      time += durations[j];
      index.push(j + 1);
      count++;
      if (time > availableTime) {
        break;
      }
    }
    items.push({ index: index, time: time, count: count });
  }

  for (let i = durations.length - 1; i >= 0; i--) {
    let index = [];
    let time = 0;
    let count = 0;
    for (let j = i; j >= 0; j--) {
      time += durations[j];
      index.unshift(j + 1);
      count++;
      if (time > availableTime) {
        break;
      }
    }
    items.push({ index: index, time: time, count: count });
  }

  console.log(items);
  let clean = [];
  for (let i = 0; i < items.length; i++) {
    if (items[i].time <= availableTime) {
      clean.push(items[i]);
    }
  }
  let result = clean[0];
  for (let i = 1; i < clean.length; i++) {
    if (result.count <= clean[i].count) {
      result = clean[i];
    }
  }
  console.log(result);

  return {
    start: result.index[0],
    end: result.index[result.index.length - 1],
    count: result.count,
    minute: result.time,
  };
}

const durations = [20, 20, 60, 5, 5, 5];
const availableTime = 40;
const result = bestStudySession(durations, availableTime);

console.log("aaaaaaasaaaaaaaaaaaaaaaaaaa");
console.log(bestStudySession(durations, availableTime));
