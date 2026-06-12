import { RegisterProps } from "../types/RegisterProps";

export const loginUser = async ({email, password}:RegisterProps) => {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,password,
    }),
  });

  return response.json();
};