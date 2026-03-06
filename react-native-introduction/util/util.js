const TempUnit = {
  celcius: "°C",
  farahneit: "°F",
};

function convertTo(tempValue, unitTo) {
  if (unitTo === TempUnit.celcius) {
    return (tempValue - 32) / 1.8;
  } else if (unitTo === TempUnit.farahneit) {
    return tempValue * 1.8 + 32;
  } else {
    throw new Error("Invalid unit");
  }
}

function getOppositeUnit(unit) {
  return unit === TempUnit.celcius ? TempUnit.farahneit : TempUnit.celcius;
}

function isColdTemperature(temp, unit) {
  if (unit === TempUnit.celcius) {
    return temp <= 0;
  } else if (unit === TempUnit.farahneit) {
    return temp <= 32;
  } else {
    throw new Error("Invalid unit");
  }
}

export { TempUnit, convertTo, getOppositeUnit, isColdTemperature };
