import { useState } from "react";
import AuthForm from "./components/AuthForm";
import TasksPage from "./components/TasksPage";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token") ?? "");
  const [email, setEmail] = useState(() => localStorage.getItem("email") ?? "");

  function handleAuth(newToken: string, newEmail: string) {
    localStorage.setItem("token", newToken);
    localStorage.setItem("email", newEmail);
    setToken(newToken);
    setEmail(newEmail);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    setToken("");
    setEmail("");
  }

  if (!token) return <AuthForm onAuth={handleAuth} />;
  return <TasksPage email={email} onLogout={handleLogout} />;
}