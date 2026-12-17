export function isValidEmail(value: string): boolean {
  const email = value.trim();
  if (email.length > 254) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (!local || !domain || local.length > 64) return false;
  if (!/^[a-zA-Z0-9.!#$%&*+\/=?^_`{|}~-]+$/.test(local)) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;

  const labels = domain.split(".");
  if (labels.length < 2) return false;
  if (!labels.every((label) =>
    /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label),
  )) return false;

  return /^(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9-]+)$/.test(labels[labels.length - 1]);
}
