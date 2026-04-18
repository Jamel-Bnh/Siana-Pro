export function formatNumberWithSpaces(value: number): string {
  return value.toLocaleString("fr-FR").replace(/,/g, " ");
}

export function formatPercentage(value: number): string {
  if (value > 0) return `+${value.toString().replace(".", ",")}%`;
  return `${value.toString().replace(".", ",")}%`;
}