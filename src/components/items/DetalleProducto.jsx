import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import estilos from "./DetalleProducto.module.css";

const DetalleProducto = () => {

  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const cargarProducto = async () => {
      try {
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          setError("El producto no existe.");
        }
      } catch (error) {
        console.error("Error al cargar el producto:", error);
        setError("No se pudo cargar el producto.");
      } finally {
        setCargando(false);
      }
    };

    cargarProducto();

  }, [id]);

  if (cargando) {
    return <h2 className={estilos.mensaje}>Cargando producto...</h2>;
  }

  if (error || !producto) {
    return <h2 className={estilos.mensaje}>{error || "Producto no encontrado."}</h2>;
  }

  return (
    <section className={estilos.wrapper}>

      <div className={estilos.imagenWrapper}>
        {producto.imagen ? (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className={estilos.imagen}
          />
        ) : (
          <span className={estilos.emoji}>{producto.emoji}</span>
        )}
      </div>

      <div className={estilos.info}>

        {producto.categoria && (
          <span className={estilos.categoriaBadge}>{producto.categoria}</span>
        )}

        <h1 className={estilos.nombre}>{producto.nombre}</h1>

        <h2 className={estilos.precio}>
          ${Number(producto.precio).toLocaleString("es-AR")}
        </h2>

        <p className={estilos.descripcion}>{producto.descripcion}</p>

        <p className={estilos.stock}>
          Stock disponible: {producto.stock}
        </p>

        <Link to="/productos" className={estilos.volver}>
          ← Volver a productos
        </Link>

      </div>

    </section>
  );
};

export default DetalleProducto;
