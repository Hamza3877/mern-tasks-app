import AuthForm from "./components/AuthForm";
import TasksPage from "./components/TasksPage";
import { loggedIn, loggedOut } from "./store/authSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

export default function App() {
  const dispatch = useAppDispatch();
  const { token, email } = useAppSelector((state) => state.auth);

  if (!token) {
    return <AuthForm onAuth={(t, e) => dispatch(loggedIn({ token: t, email: e }))} />;
  }
  return <TasksPage email={email} onLogout={() => dispatch(loggedOut())} />;
}






// import { useState } from "react";
// import AuthForm from "./components/AuthForm";
// import TasksPage from "./components/TasksPage";

// export default function App() {
//   const [token, setToken] = useState(() => localStorage.getItem("token") ?? "");
//   const [email, setEmail] = useState(() => localStorage.getItem("email") ?? "");

//   function handleAuth(newToken: string, newEmail: string) {
//     localStorage.setItem("token", newToken);
//     localStorage.setItem("email", newEmail);
//     setToken(newToken);
//     setEmail(newEmail);
//   }

//   function handleLogout() {
//     localStorage.removeItem("token");
//     localStorage.removeItem("email");
//     setToken("");
//     setEmail("");
//   }

//   if (!token) return <AuthForm onAuth={handleAuth} />;
//   return <TasksPage email={email} onLogout={handleLogout} />;
// }