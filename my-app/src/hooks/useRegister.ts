import { registerUser } from "../services/register";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const useRegister = () => {
    
  const router = useRouter()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const response = await registerUser({
        email,
        password,
      });

      console.log(response);

      if (response.success) {
        setEmail("");
        setPassword("");

      } else {
        setError(response.error);
        return
      }

      
     
      // Autologin para cumplir el flujo: registro -> productos + navbar con email.
      localStorage.setItem(
        "user",
        JSON.stringify({ email })
      );
      localStorage.setItem("isLogin", "true");

      router.push("/");

    } catch (error) {
      setError("Ha ocurrido un error");


    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    loading,
    error,
    setEmail,
    setPassword,
    setLoading,
    handleSubmit,
  };
};