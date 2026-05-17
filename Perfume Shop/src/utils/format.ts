export function formatBDT(value: number) {
  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `BDT ${Math.round(value).toLocaleString("en-BD")}`;
  }
}

export function formatMl(ml: number) {
  return `${ml}ml`;
}
