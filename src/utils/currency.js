const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

const compactRupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 2,
});

export function formatCurrency(value, compact = false) {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    return '₹0.00';
  }

  return compact ? compactRupeeFormatter.format(numericValue) : rupeeFormatter.format(numericValue);
}

export function formatPercent(value) {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    return '0.00%';
  }

  return `${numericValue.toFixed(2)}%`;
}
