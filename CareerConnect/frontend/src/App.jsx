import { useEffect, useState } from "react";
import Home from "./Home";
import Register from "./Register";
import Login from "./Login";

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keep path in sync when using history.pushState from components
  useEffect(() => {
    const originalPush = window.history.pushState;
    window.history.pushState = function (...args) {
      originalPush.apply(this, args);
      setPath(window.location.pathname);
    };
    return () => {
      window.history.pushState = originalPush;
    };
  }, []);

  if (path === "/register" || path.startsWith("/register")) {
    return <Register />;
  }
  if (path === "/login" || path.startsWith("/login")) {
    return <Login />;
  }
  return <Home />;
}

export default App;
