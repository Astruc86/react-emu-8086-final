import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useBusqueda } from "../../context/BusquedaContext";
import estilosCard from "../items/Item.module.css";
import styles from "./ResultadoBusqueda.module.css";

const ResultadoBusqueda = () => {

  const { busqueda } = useBusqueda();
  const navigate = useNavigate();

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Si la búsqueda se vacía (por ej. el usuario borra el texto), volvemos al inicio
  useEffect(() => {
    if (!busqueda || busqueda.trim() === "") {
      navigate("/");
    }
  }, [busqueda, navigate]);

  // Traemos TODOS los productos una vez (independiente de la paginación de /productos,
  // para que la búsqueda encuentre resultados en todo el catálogo y no solo en la página visible)
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const snapshot = await getDocs(collection(db, "productos"));
        const lista = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setProductos(lista);
      } catch (error) {
        console.error("Error al buscar productos:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>Productos encontrados</h2>

      {cargando ? (
        <p className={styles.noResultados}>Buscando...</p>
      ) : (
        <div className={styles.grid}>
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((producto) => (
              <article key={producto.id} className={estilosCard.card}>

                <Link to={`/producto/${producto.id}`} className={estilosCard.imageWrapper}>
                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className={estilosCard.imagenProducto}
                    />
                  ) : (
                    <div className={estilosCard.emojiContainer}>
                      <span className={estilosCard.emoji}>{producto.emoji}</span>
                    </div>
                  )}
                </Link>

                <div className={estilosCard.body}>
                  <div className={estilosCard.header}>
                    <Link to={`/producto/${producto.id}`} className={estilosCard.nombreLink}>
                      <h2 className={estilosCard.nombre}>{producto.nombre}</h2>
                    </Link>
                  </div>

                  {producto.categoria && (
                    <span className={estilosCard.categoriaBadge}>{producto.categoria}</span>
                  )}

                  <p className={estilosCard.precio}>
                    <span className={estilosCard.moneda}>ARS</span>
                    {Number(producto.precio).toLocaleString("es-AR")}
                  </p>

                  <Link to={`/producto/${producto.id}`} className={estilosCard.btnDetalle}>
                    Ver detalle
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <p className={styles.noResultados}>
              No hay productos que coincidan con "{busqueda}".
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultadoBusqueda;
