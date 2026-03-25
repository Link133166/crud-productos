import { Button, Card } from "flowbite-react";
import PerfilModal from "../components/PerfilModal";
import { useState } from "react";

const Perfil = () => {
  const [showModal, setShowModal] = useState(false);

  const [perfil, setPerfil] = useState({
    id: 1,
    nombre: "Bonnie Green",
    cargo: "Visual Designer",
    foto_url: "https://flowbite.com/docs/images/people/profile-picture-5.jpg"
  });

  const handleCloseModal = () => setShowModal(false);


  const handleSuccess = (nuevosDatos) => {
    setPerfil(nuevosDatos);
    setShowModal(false);
  };

  return (
    <div className="w-full pb-10">
      <Card className="w-full overflow-hidden p-0 rounded-none border-x-0">
        
        <div
          className="h-48 w-full bg-cover bg-center"
          style={{ backgroundImage: "url('https://flowbite.com/docs/images/blog/image-1.jpg')" }}
        />

        <div className="flex flex-col items-center pb-10 -mt-16">
          <img
            alt={perfil.nombre}
            height="112"
            src={perfil.foto_url}
            width="112"
            className="mb-3 rounded-full shadow-lg border-4 border-white dark:border-gray-800"
          />
          <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
            {perfil.nombre}
          </h5>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {perfil.cargo}
          </span>
          
          <div className="mt-4 flex space-x-3 lg:mt-6">
            <Button onClick={() => setShowModal(true)}>
              Editar Perfil
            </Button>
          </div>
        </div>

      </Card>
      <PerfilModal
        show={showModal}
        onClose={handleCloseModal}
        onSuccess={handleSuccess}
        perfil={perfil}
      />
    </div>
  );
};

export default Perfil;