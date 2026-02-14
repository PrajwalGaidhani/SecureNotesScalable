import { useState } from "react";
import Auth from "./Auth";
import Home from "./Home";

export default function App() {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token") // persist across refresh
  );

  const handleLoginSuccess = (jwt: string) => {
    localStorage.setItem("token", jwt);
    console.log("Token saved:", jwt);
    setToken(jwt);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return <Home token={token} onLogout={handleLogout} />;
}