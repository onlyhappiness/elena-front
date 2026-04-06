const USER_ID_KEY = "elena_user_id";

function generateUUID(): string {
  return crypto.randomUUID();
}

export function getUserId(): string {
  if (typeof window === "undefined") return generateUUID();

  const stored = localStorage.getItem(USER_ID_KEY);
  if (stored) return stored;

  const id = generateUUID();
  localStorage.setItem(USER_ID_KEY, id);
  return id;
}
