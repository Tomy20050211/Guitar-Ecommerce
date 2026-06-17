export const getGuitars = async () => {
    const res = await fetch("/api/products")

    if(!res.ok){
        throw new Error("Error al obtener las guitarras")

    }

    return await res.json()
}