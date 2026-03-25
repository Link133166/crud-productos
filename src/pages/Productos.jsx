import { useState, useEffect } from "react";
import { Checkbox, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow, Button, Spinner } from "flowbite-react";
import ProductoModal from "../components/ProductoModal";
import api from "../services/axios";
import API_CONFIG from "../services/config";

const Productos = () => {
  const [showModal, setShowModal] = useState(false);
  const [productos, setProductos] = useState([]);
  const [productoEdit, setProductoEdit] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProductos = async () => {
    setIsLoading(true);
    try {
      const res = await api.get(API_CONFIG.ENDPOINTS.PRODUCTOS);
      setProductos(res.data.data || []);
    } catch (error) {
      console.error("Error al obtener los productos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este producto? ")) {
      return;
    }

    try {
      await api.delete(`${API_CONFIG.ENDPOINTS.PRODUCTOS}/${id}`);
      fetchProductos(); 
    } catch (error) {
      console.error("Error al eliminar el producto:", error);
    }
  };

  const handleEditarClick = (producto) => {
    setProductoEdit(producto);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setProductoEdit(null);
  };

  return (
    <div className="overflow-x-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Productos</h1>
        <Button onClick={() => setShowModal(true)}>Nuevo Producto</Button>
      </div>

      <Table hoverable>
        <TableHead>
          <TableRow>
            <TableHeadCell className="p-4"></TableHeadCell>
            <TableHeadCell>Nombre</TableHeadCell>
            <TableHeadCell>Descripción</TableHeadCell>
            <TableHeadCell>Foto</TableHeadCell>
            <TableHeadCell>Acciones</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center p-8">
                <Spinner size="lg" aria-label="Cargando productos..." />
              </TableCell>
            </TableRow>
          ) : productos.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center p-8 text-gray-500">
                No hay productos registrados.
              </TableCell>
            </TableRow>
          ) : (
            productos.map((producto) => (
              <TableRow key={producto.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell className="p-4">
                  <Checkbox />
                </TableCell>
                <TableCell>{producto.nombre}</TableCell>
                <TableCell>{producto.descripcion}</TableCell>
                <TableCell>
                  {producto.foto_url ? (
                    <img
                      src={producto.foto_url}
                      alt={producto.nombre}
                      className="h-10 w-19 object-scale-down rounded"
                    />
                  ) : (
                    <span className="text-gray-400 italic">Sin foto</span>
                  )}
                </TableCell>
                <TableCell className="flex gap-4">
                  <button
                    type="button"
                    className="font-bold text-primary-600 hover:underline dark:text-primary-500"
                    onClick={() => handleEditarClick(producto)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    className="font-bold text-red-600 hover:underline dark:text-red-500"
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <ProductoModal
        show={showModal}
        onClose={handleCloseModal}
        onSuccess={fetchProductos}
        producto={productoEdit}
      />
    </div>
  );
};

export default Productos;