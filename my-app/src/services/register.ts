import { RegisterProps } from "../types/RegisterProps";

export const registerUser = async({email, password}: RegisterProps) =>{

    const response = await fetch("api/auth/register", {
         method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email, password
        })
    })

    return response.json()


}