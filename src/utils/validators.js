export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const isValidPassword = (v) => v.length >= 8 && /[!@#$%^&*]/.test(v);

