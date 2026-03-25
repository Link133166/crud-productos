import { FileInput, Label, Modal, ModalBody, ModalFooter, ModalHeader, Textarea, TextInput, Button, Spinner } from "flowbite-react";
import { useEffect, useState } from "react";
import api from "../services/axios";
import API_CONFIG from "../services/config";

const ProductoModal = ({ show, onClose, onSuccess, producto }) => {
    const [preview, setPreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        foto: null
    });

    useEffect(() => {
        return () => {
            if (preview && typeof preview === "string" && preview.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    useEffect(() => {
        if (producto) {
            setForm({
                nombre: producto.nombre || "",
                descripcion: producto.descripcion || "",
                foto: null
            });

            if (producto.foto_url) {
                setPreview(producto.foto_url);
            } else {
                setPreview(null);
            }
        } else {
            setForm({ nombre: "", descripcion: "", foto: null });
            setPreview(null);
        }
    }, [producto, show]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, foto: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("nombre", form.nombre);
        formData.append("descripcion", form.descripcion);
        if (form.foto) formData.append("foto", form.foto);

        try {
            if (producto) {
                await api.put(`${API_CONFIG.ENDPOINTS.PRODUCTOS}/${producto.id}`, formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
            } else {
                await api.post(API_CONFIG.ENDPOINTS.PRODUCTOS, formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
            }
            
            console.log("éxito");
            onSuccess();
            onClose();
        } catch (err) {
            console.error("error al guardar producto:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal show={show} onClose={!isSubmitting ? onClose : undefined}>
            <ModalHeader>
                <p className="text-white-600 md:font-bold">
                    {producto ? "Editar Producto" : "Agregar Producto"}
                </p>
            </ModalHeader>
            <ModalBody>
                <form id="productoForm" onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="nombre">Nombre del Producto</Label>
                        </div>
                        <TextInput 
                            id="nombre" 
                            placeholder="Producto x" 
                            value={form.nombre} 
                            onChange={handleChange} 
                            disabled={isSubmitting}
                            required 
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="descripcion">Descripción</Label>
                        </div>
                        <Textarea 
                            id="descripcion" 
                            placeholder="Este producto sirve para..." 
                            value={form.descripcion} 
                            onChange={handleChange} 
                            disabled={isSubmitting}
                            required 
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="foto">Foto del Producto</Label>
                        </div>
                        <FileInput 
                            id="foto" 
                            required={!producto} 
                            onChange={handleFileChange} 
                            disabled={isSubmitting}
                            accept="image/*"
                        />
                        <div className="">
                            {preview && (
                                <img 
                                    src={preview} 
                                    alt="Preview" 
                                    className="mt-2 rounded-lg h-48 object-contain"
                                />
                            )}
                        </div>
                    </div>
                </form>
            </ModalBody>
            <ModalFooter>
                <Button type="submit" form="productoForm" disabled={isSubmitting}>
                    {isSubmitting ? <><Spinner size="sm" className="mr-2"/> Guardando...</> : "Guardar"}
                </Button>
                <Button color="red" onClick={onClose} disabled={isSubmitting}>
                    Cancelar
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default ProductoModal;