const API_CONFIG ={
    BASEURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
    ENDPOINTS: {
        PRODUCTOS:  "/api/productos",

    },
    TIMEOUT: 10000,
}
export default API_CONFIG