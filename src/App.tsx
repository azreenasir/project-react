import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import { AuthMode } from "./types/auth";

function App() {
  const [mode, setMode] = useState<AuthMode>("login");

  const handleSwitch = (next: AuthMode) => setMode(next);

  return (
    <div className="relative min-h-screen overflow-hidden bg-white dark:bg-[#121212] ">
      <main className="relative flex min-h-screen items-center justify-center px-4 py-12">
        {mode === "login" ? (
          <Login onSwitch={handleSwitch} />
        ) : (
          <Register onSwitch={handleSwitch} />
        )}
      </main>
    </div>
  );
}

export default App;
