import { useEffect, useState } from "react";

const readFromStorage = () => {
  if (typeof window === "undefined") return { isLogin: false, email: "" };

  const isLogin = localStorage.getItem("isLogin") === "true";
  const userRaw = localStorage.getItem("user");

  let email = "";
  if (userRaw) {
    try {
      const user = JSON.parse(userRaw) as { email?: string };
      email = user?.email ?? "";
    } catch {
      email = "";
    }
  }

  return { isLogin, email };
};

export const useAuth = () => {
  const [state, setState] = useState(() => readFromStorage());

  useEffect(() => {
    const onStorage = () => {
      setState(readFromStorage());
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);


  return state;
};




