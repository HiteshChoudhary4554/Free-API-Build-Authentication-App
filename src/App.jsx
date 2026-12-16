import Home from "./pages/Home.jsx";
import { useEffect, useState } from "react";
import { Navigate } from "@tanstack/react-router";
import storage from "./storage/localStorage.js";
import serviceMethod from "./service.js";

function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  useEffect(() => {
    async function refreshAccessToken() {
      setLoading(true);
      try {
        const isRefresh = await serviceMethod.refreshAccessToken();
        if (isRefresh) {
          await fetchData();
        }
      } catch {
        setUser(null);
      }
    }

    async function fetchData() {
      setLoading(true);
      try {
        const userData = await serviceMethod.getCurrentUser();
        if (userData) {
          setUser(userData);
          storage.setData(userData);
        } else {
          await refreshAccessToken();
        }
      } catch {
        setLoading(false);
      }

      setLoading(false);
    }
    fetchData();
  }, []);

  if (!loading && !user) {
    return <Navigate to="/login" />;
  }

  return loading ? (
    <div>Loading...</div>
  ) : (
    <div>
      <Home />
    </div>
  );
}

export default App;
