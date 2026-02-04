const API = "http://localhost:5000"

export const getTasks = async () => {

    const res = await fetch(`${API}/productos`)
    return res.json()
}
