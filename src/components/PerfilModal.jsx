import { Button, FileInput, Label, Modal, ModalBody, ModalFooter, ModalHeader, TextInput, Spinner } from "flowbite-react"
import { useState, useEffect } from "react";


const PerfilModal = ({ show, onClose, onSuccess, perfil }) => {
    const [preview, setPreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        nombre: "",
        foto: null
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    useEffect(() => {
        return () => {
            if (preview && typeof preview === "string" && preview.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    useEffect(() => {
        if (perfil) {
            setForm({ nombre: perfil.nombre || "", foto: null });
            setPreview(perfil.foto_url || null);
        } else {
            setForm({ nombre: "", foto: null });
            setPreview(null);
        }
    }, [perfil, show]);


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

        setTimeout(() => {
            console.log("Perfil guardado (estático):", form);
            setIsSubmitting(false);
            onSuccess({
                id: perfil?.id || 1,
                nombre: form.nombre,
                cargo: perfil?.cargo || "Visual Designer",
                foto_url: preview
            });
        }, 1000);

    };

    return (
        <Modal show={show} onClose={!isSubmitting ? onClose : undefined}>
            <ModalHeader>
                <p>Edita tu perfil</p>
            </ModalHeader>
            <ModalBody>
                <form id="perfilForm" onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <div className="mb-2 block">
                            <Label htmlFor="nombre">Nombre del usuario</Label>
                        </div>
                        <TextInput
                            id="nombre"
                            placeholder="Ingresa el nombre con el que serás visto"
                            value={form.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label>Foto de perfil</Label>
                        </div>
                        <FileInput
                            id="foto"
                            onChange={handleFileChange}
                            accept="image/*"
                        />
                        {preview && (
                            <img
                                src={preview}
                                alt="Preview"
                                className="mt-2 rounded-lg h-48 object-contain"
                            />
                        )}
                    </div>
                </form>
            </ModalBody>
            <ModalFooter>
                <Button type="submit" form="perfilForm" disabled={isSubmitting}>
                    {isSubmitting ? <><Spinner size="sm" className="mr-2" /> Guardando...</> : "Guardar"}
                </Button>
                <Button color="red" onClick={onClose} disabled={isSubmitting}>
                    Cancelar
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default PerfilModal;