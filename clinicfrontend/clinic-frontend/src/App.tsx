import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [token, setToken] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {token ? <Dashboard token={token} onLogout={() => setToken("")} />
 : <Login onLogin={setToken} />}
    </div>
  );
}
