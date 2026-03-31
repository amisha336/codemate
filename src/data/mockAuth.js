export const REG = [{ email: "user@demo.com", password: "Demo@123", name: "Demo User" }];

export function authenticate(email, password) {
  const found = REG.find((u) => u.email === email && u.password === password);
  return found ? { ok: true, user: { name: found.name, email: found.email, role: "user" } } : { ok: false, error: "Account not found or wrong credentials." };
}

export function isRegistered(email) {
  return Boolean(REG.find((u) => u.email === email));
}

export function registerUser({ name, email, password }) {
  if (isRegistered(email)) return { ok: false, error: "Email already registered" };
  REG.push({ email, password, name });
  return { ok: true };
}

export function resetPassword(email, newPassword) {
  const u = REG.find((x) => x.email === email);
  if (!u) return { ok: false, error: "No account found with this email." };
  u.password = newPassword;
  return { ok: true };
}

