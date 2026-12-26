// Returns the remaining stock, or throws if the input is not valid.
function calculateRemaining(quantity, sold) {
  const isNonNegativeInteger = (n) => Number.isInteger(n) && n >= 0;

  if (!isNonNegativeInteger(quantity) || !isNonNegativeInteger(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateRemaining };
