// path   = which URL, for example "/tasks"
// method = GET (read), POST (add), PUT (change), DELETE (remove)
// body   = the data we send (only for POST and PUT)
export async function api(path: string, method = "GET", body?: object) {
  // send the request to the server
  const res = await fetch("/api" + path, {
    method: method,
    headers: {
      "Content-Type": "application/json", // we are sending JSON
      Authorization: "Bearer " + localStorage.getItem("token"), // our login ticket
    },
    body: body ? JSON.stringify(body) : undefined, // turn the data into text
  });

  // DELETE sends back nothing, so there is nothing to read
  if (res.status === 204) return { ok: true, data: null };

  const data = await res.json(); // read the server's answer
  return { ok: res.ok, data: data }; // ok is true when the request worked
}



/* export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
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
} */