import { getGuitars } from "../services/getGuitars";
import { useState, useEffect } from "react";


export const useGuitars = () => {
    const [guitars, setGuitars] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchGuitars = async () =>{
        try{
            setLoading(true)
            const data = await getGuitars()
            setGuitars(data)
        }catch(error){
           console.log("Algo salio mal con el hook de guitarras") 
        }finally{
            setLoading(false)
        }
    }

    useEffect(() =>{
        // Evita setState sincronizado dentro del efecto.
        const run = async () => {
          await fetchGuitars();
        };
        run();
    }, [])



    return {
        guitars,
        loading,
        refetch: fetchGuitars
    }
}