const ACCOUNTS_KEY = "kerguipa_accounts";
const SESSION_KEY = "kerguipa_session";

function createAuthError(message, field) {
  const error = new Error(message);
  error.field = field;
  return error;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw createAuthError("Impossible d’enregistrer vos données sur cet appareil. Vérifiez l’espace de stockage puis réessayez.");
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function validateRegistration({ agencyName, email, password }) {
  if (!agencyName.trim()) throw createAuthError("Indiquez le nom de votre agence.", "agencyName");
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw createAuthError("Saisissez une adresse email valide.", "email");
  if (password.length < 8) throw createAuthError("Le mot de passe doit contenir au moins 8 caractères.", "password");
}

function publicAccount(account) {
  return {
    tenantId: account.tenantId,
    agencyName: account.agencyName,
    email: account.email,
    phone: account.phone || "",
  };
}

export async function getSession() {
  const session = readStorage(SESSION_KEY, null);
  return session && session.tenantId && session.email ? session : null;
}

export async function register({ agencyName, email, phone, password }) {
  validateRegistration({ agencyName, email, password });
  const accounts = readStorage(ACCOUNTS_KEY, []);
  const normalizedEmail = normalizeEmail(email);

  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw createAuthError("Un compte existe déjà avec cette adresse email. Connectez-vous plutôt.", "email");
  }

  const account = {
    tenantId: `tenant_${globalThis.crypto?.randomUUID?.() || Date.now()}`,
    agencyName: agencyName.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    // Démonstration locale uniquement : ne jamais stocker un mot de passe ainsi en production.
    password,
  };
  saveStorage(ACCOUNTS_KEY, [...accounts, account]);

  const session = publicAccount(account);
  saveStorage(SESSION_KEY, session);
  return session;
}

export async function login({ email, password }) {
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw createAuthError("Saisissez votre adresse email.", "email");
  if (!password) throw createAuthError("Saisissez votre mot de passe.", "password");

  const normalizedEmail = normalizeEmail(email);
  const account = readStorage(ACCOUNTS_KEY, []).find((item) => item.email === normalizedEmail);
  if (!account || account.password !== password) {
    throw createAuthError("Email ou mot de passe incorrect.");
  }

  const session = publicAccount(account);
  saveStorage(SESSION_KEY, session);
  return session;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
