import { useState } from "react";
import { api } from "../api";

// The things this component receives from its parent (App)
type Props = {
  onLogin: () => void; // a function to call when login works
};

export default function AuthForm({ onLogin }: Props) {
  // three memory boxes
  const [email, setEmail] = useState("");       // what the user typed as email
  const [password, setPassword] = useState(""); // what the user typed as password
  const [error, setError] = useState("");       // an error message to show

  // path is "login" or "register"
  async function sendAuth(path: string) {
    const result = await api("/auth/" + path, "POST", { email, password });

    if (result.ok) {
      localStorage.setItem("token", result.data.token); // save the login ticket
      onLogin();                                        // tell the parent: it worked
    } else {
      setError(result.data.error); // show the server's message
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-sm p-4">
      <h1 className="mb-4 text-2xl font-bold">Login or Register</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-2 block w-full border p-2"
      />
      <input
        type="password"
        placeholder="Password (min 6 characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mb-2 block w-full border p-2"
      />

      {error && <p className="mb-2 text-red-600">{error}</p>}

      <button
        onClick={() => sendAuth("login")}
        className="mr-2 bg-blue-600 px-4 py-2 text-white"
      >
        Login
      </button>
      <button
        onClick={() => sendAuth("register")}
        className="bg-gray-600 px-4 py-2 text-white"
      >
        Register
      </button>
    </div>
  );
}


/* import { useState } from "react";
import type { FormEvent } from "react";
import { api } from "../api";

type Props = { onAuth: (token: string, email: string) => void };
type AuthResponse = { token: string; email: string };

export default function AuthForm({ onAuth }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      const data = await api<AuthResponse>(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      onAuth(data.token, data.email);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-sm rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-gray-800">
          {mode === "login" ? "Login" : "Create account"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 characters)"
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        <button
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          {mode === "login" ? "No account? Register" : "Have an account? Login"}
        </button>
      </div>
    </div>
  );
} */