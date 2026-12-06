export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token") ?? "";

  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  // Token expired or invalid: log out (but not for login/register errors)
  if (res.status === 401 && !path.startsWith("/auth")) {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.reload();
    throw new Error("Session expired");
  }

  if (res.status === 204) return undefined as T;

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data as T;
}