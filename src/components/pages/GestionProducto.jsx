import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from 'firebase/firestore';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { db } from '../../firebase/config';
import FormProducto from './FormProducto';
import styles from './GestionProducto.module.css';

const CATEGORIAS = ['Intel', 'AMD'];

const estadoInicialForm = {
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  imagen: '',
};

const GestionProducto = () => {

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [imagenFile, setImagenFile] = useState(null);
  const [productoEditId, setProductoEditId] = useState(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [grabando, setGrabando] = useState(false);

  const modo = productoEditId ? 'edicion' : 'alta';

  // ── Cargar productos ──────────────────────────────
  const cargarProductos = async () => {
    setCargando(true);
    try {
      const snapshot = await getDocs(collection(db, 'productos'));
      const lista = snapshot.docs.map(docSnap => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setProductos(lista);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  // ── Abrir / cerrar modal ──────────────────────────
  const abrirModalAlta = () => {
    setProductoEditId(null);
    setDatosForm(estadoInicialForm);
    setImagenFile(null);
    setModalAbierto(true);
  };

  const abrirModalEdicion = (producto) => {
    setProductoEditId(producto.id);
    setDatosForm({
      nombre: producto.nombre || '',
      descripcion: producto.descripcion || '',
      categoria: producto.categoria || '',
      precio: producto.precio ?? '',
      stock: producto.stock ?? '',
      imagen: producto.imagen || '',
    });
    setImagenFile(null);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setProductoEditId(null);
    setImagenFile(null);
  };

  // ── Eliminar ───────────────────────────────────────
  const handleEliminar = async (id) => {
    const confirmacion = window.confirm(
      '¿Seguro que querés eliminar este producto? Esta acción no se puede deshacer.'
    );
    if (!confirmacion) return;

    try {
      await deleteDoc(doc(db, 'productos', id));
      await cargarProductos();
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      alert('No se pudo eliminar el producto.');
    }
  };

  // ── Inputs del formulario ─────────────────────────
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({ ...datosForm, [name]: value });
  };

  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files[0]);
  };

  // ── Subida de imagen a ImgBB ──────────────────────
  const subirImagen = async (archivo) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;

    const formData = new FormData();
    formData.append('image', archivo);

    const respuesta = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      { method: 'POST', body: formData }
    );

    const datos = await respuesta.json();

    if (datos.success) {
      return datos.data.url;
    }

    return null;
  };

  // ── Guardar (alta o edición) ──────────────────────
  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    if (Number(datosForm.precio) <= 0 || Number(datosForm.stock) < 0) {
      alert('El precio tiene que ser mayor a cero y el stock no puede ser negativo.');
      return;
    }

    if (!imagenFile && modo === 'alta') {
      alert('Tenés que seleccionar una imagen para el producto.');
      return;
    }

    setGrabando(true);

    try {
      let urlImagen = datosForm.imagen;

      if (imagenFile) {
        const urlSubida = await subirImagen(imagenFile);
        if (!urlSubida) {
          alert('No se pudo subir la imagen. Probá de nuevo.');
          setGrabando(false);
          return;
        }
        urlImagen = urlSubida;
      }

      const datosProducto = {
        nombre: datosForm.nombre,
        descripcion: datosForm.descripcion,
        categoria: datosForm.categoria,
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        imagen: urlImagen,
      };

      if (modo === 'alta') {
        await addDoc(collection(db, 'productos'), datosProducto);
      } else {
        await updateDoc(doc(db, 'productos', productoEditId), datosProducto);
      }

      await cargarProductos();
      cerrarModal();
    } catch (error) {
      console.error('Error al guardar el producto:', error);
      alert('Ocurrió un error al guardar el producto.');
    } finally {
      setGrabando(false);
    }
  };

  const formatoPeso = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
  });

  return (
    <div className={styles.panel}>

      <div className={styles.header}>
        <h1 className={styles.titulo}>Gestión de Productos</h1>
        <button className={styles.btnAgregar} onClick={abrirModalAlta}>
          <Plus size={16} /> Agregar producto
        </button>
      </div>

      {cargando ? (
        <p className={styles.estadoTexto}>Cargando productos…</p>
      ) : productos.length === 0 ? (
        <p className={styles.estadoTexto}>Todavía no hay productos cargados.</p>
      ) : (
        <div className={styles.tablaWrapper}>
          <table className={styles.tabla}>
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className={styles.thumb}>
                      {item.imagen
                        ? <img src={item.imagen} alt={item.nombre} />
                        : <span>{item.emoji}</span>
                      }
                    </div>
                  </td>
                  <td className={styles.nombre}>{item.nombre}</td>
                  <td>{item.categoria}</td>
                  <td className={styles.center}>{item.stock}</td>
                  <td className={styles.precio}>{formatoPeso.format(item.precio)}</td>
                  <td>
                    <div className={styles.acciones}>
                      <button
                        onClick={() => abrirModalEdicion(item)}
                        className={styles.boton}
                        title="Editar producto"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleEliminar(item.id)}
                        className={styles.botonEliminar}
                        title="Eliminar producto"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalAbierto && (
        <FormProducto
          datosForm={datosForm}
          modo={modo}
          grabando={grabando}
          categorias={CATEGORIAS}
          manejarCambio={manejarCambio}
          manejarCambioImagen={manejarCambioImagen}
          manejarEnvio={manejarEnvio}
          cerrarModal={cerrarModal}
        />
      )}

    </div>
  );
};

export default GestionProducto;
