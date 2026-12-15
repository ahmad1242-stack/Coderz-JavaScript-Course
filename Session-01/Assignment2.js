function calculate(minutes, fee) {
  if (minutes > 75) {
    fee = (minutes - 75) / 15;
    if (!Number.isInteger(fee)) {
      fee = parseInt(fee + 1) * 3 + 8;
    } else {
      fee = fee * 3 + 8;
    }
  } else {
    fee = (minutes - 15) / 15;
    if (!Number.isInteger(fee)) {
      fee = parseInt(fee + 1) * 2;
    } else {
      fee = fee * 2;
    }
  }
  return fee;
}

function calculateParkingFee(minutes, isMember, hasCoupon) {
  let fee = 0;
  if (minutes < 0) return null;
  if (minutes <= 15) return 0;
  if (minutes > 15) {
    fee = calculate(minutes, fee);
  }

  if (isMember == true && hasCoupon == true) {
    if (fee - fee * 0.25 < fee - 6) {
      if (fee - fee * 0.25 >= 30) return 30;
      return fee - fee * 0.25;
    } else {
      if (fee - 6 >= 30) return 30;
      return fee - 6;
    }
  } else if (isMember == true) {
    if (fee - fee * 0.25 >= 30) return 30;
    return fee - fee * 0.25;
  } else if (hasCoupon == true) {
    if (fee - 6 >= 30) return 30;
    if (fee - 6 < 0) return 0;
    return fee - 6;
  } else {
    if (fee >= 30) return 30;
    return fee;
  }
}
console.log("***********************");
console.log(calculateParkingFee(15, false, false));

console.log(calculateParkingFee(16, false, false));

console.log(calculateParkingFee(75, false, false));

console.log(calculateParkingFee(76, false, false));

console.log(calculateParkingFee(76, true, false));

console.log(calculateParkingFee(16, false, true));

console.log(calculateParkingFee(90, true, true));

console.log(calculateParkingFee(151, true, true));

console.log(calculateParkingFee(240, false, false));

console.log(calculateParkingFee(240, true, true));

console.log(calculateParkingFee(-10, true, false));
console.log("***********************");
