import { useEffect, useState } from "react";

const STORAGE_KEY = "ji_user_demo";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } finally {
      setLoading(false);
    }
  }, []);

  function login(email) {
    const mock = { email, name: email.split("@")[0] || "Candidate" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock));
    setUser(mock);
    return Promise.resolve(mock);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    return Promise.resolve();
  }

  const isAuthenticated = !!user;

  return { user, loading, login, logout, isAuthenticated };
}
