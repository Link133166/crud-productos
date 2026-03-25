# React + Vite
Para poder tener un perfil dinamico utilizando a laravel como API debemos hacer lo siguiente

# PerfilModal.jsx

## Deberemos de importar tanto el api como el API_CONFIG para tener los endpoints
import api from "../services/axios";
import API_CONFIG from "../services/config";

## Remplazaremos el useffect estático por el siguiente
## Este nos permitira cargar el contenido de la base de datos y previsualizar nuestros datos
    useEffect(() => {
        if (perfil) {
            setForm({ nombre: perfil.nombre || "", foto: null });
            setPreview(perfil.foto_url || null);
        } else {
            setForm({ nombre: "", foto: null });
            setPreview(null);
        }
    }, [perfil, show]);

## Por ultimo para este componente, remplazaremos el setTimeOut por el siguiente FormData con los endpoint correspondientes a nuestra API
    const formData = new FormData();
    formData.append("nombre", form.nombre);
    if (form.foto) formData.append("foto", form.foto);
    try {
        await api.post(`${API_CONFIG.ENDPOINTS.PERFIL}/${perfil.id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        onSuccess();
        onClose();
    } catch (err) {
        console.error("Error al guardar perfil:", err);
    } finally {
        setIsSubmitting(false);
    }

# Perfil.jsx
## Para que perfil sea dinamico deberemos importar lo el useEffect, api y API_CONFIG
import { useEffect } from "react";
import api from "../services/axios";
import API_CONFIG from "../services/config";

## Seguido de remplazar el const Perfil que tiene datos estaticos
## Este nos permitira obtener el perfil del sujeto
   const [perfil, setPerfil] = useState(null);
   useEffect(() => {
     api.get(API_CONFIG.ENDPOINTS.PERFIL).then(res => setPerfil(res.data.data));
   }, []);

   if (!perfil) return <p>Cargando...</p>;

## Posterior a ello remplazaremos el handleSuccess por el siguiente para obtener los datos nuevos posterior a una peticion exitosa


const handleSuccess = () => {
  api.get(API_CONFIG.ENDPOINTS.PERFIL).then(res => setPerfil(res.data.data));
  setShowModal(false);
};

# Finalmente en el el config.jsx deberemos agregar el nuevo endpoint de nuestro backend
PERFIL: "/api/perfil"