const STORAGE_KEY = "sahwat_admin_session";

export const config = {
  url: import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, ""),
  key: import.meta.env.VITE_SUPABASE_ANON_KEY,
};

export const isConfigured = Boolean(config.url && config.key);

export function getSession() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); }
  catch { return null; }
}

export function saveSession(session) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

async function request(path, options = {}, session = getSession()) {
  if (!isConfigured) throw new Error("أضف إعدادات Supabase في ملف .env أولاً.");
  const response = await fetch(`${config.url}${path}`, {
    ...options,
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${session?.access_token || config.key}`,
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
  });
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.message || payload?.msg || payload?.error_description || "تعذر تنفيذ الطلب.");
  return payload;
}

export async function signIn(email, password) {
  const session = await request("/auth/v1/token?grant_type=password", {
    method: "POST", body: JSON.stringify({ email, password }),
  }, null);
  saveSession(session);
  return session;
}

export async function signOut() {
  const session = getSession();
  if (session?.access_token) await request("/auth/v1/logout", { method: "POST" }, session).catch(() => {});
  clearSession();
}

export async function fetchTable(table) {
  return request(`/rest/v1/${table}?select=*&order=created_at.desc`, {}, null);
}

export async function saveRow(table, row, id) {
  const path = `/rest/v1/${table}${id ? `?id=eq.${encodeURIComponent(id)}` : ""}`;

  const result = await request(path, {
    method: id ? "PATCH" : "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(row),
  });

  if (id && (!Array.isArray(result) || result.length === 0)) {
    throw new Error("لم يتم تعديل أي سجل. تحقق من صلاحيات UPDATE في Supabase.");
  }

  return result;
}

export async function deleteRow(table, id) {
  return request(`/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function uploadImage(file) {
  const session = getSession();
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
  const response = await fetch(`${config.url}/storage/v1/object/town-images/${safeName}`, {
    method: "POST",
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${session?.access_token || config.key}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: file,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "فشل رفع الصورة.");
  return `${config.url}/storage/v1/object/public/town-images/${safeName}`;
}
