export function isValidSku(sku) {
  if (!sku) return false;
  const cleanSku = sku.trim();
  return cleanSku.length >= 4 && /^\d+$/.test(cleanSku);
}