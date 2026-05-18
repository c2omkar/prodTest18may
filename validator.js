function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === "number" && value > 0;
}

module.exports = { isNonEmptyString, isPositiveNumber };
