import { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  startAfter,
  getCountFromServer,
} from "firebase/firestore";
import { db } from "../firebase/config";

// Hook genérico de paginación con Firestore (por cursor).
// Se le indica la colección, el campo por el que ordenar, y cuántos items por página.
export const usePagination = (nombreColeccion, campoOrden = "nombre", itemsPorPagina = 6) => {
  const [data, setData] = useState([]);
  const [paginaActual, setPaginaActual] = useState(1);
  const [historialDocs, setHistorialDocs] = useState([null]);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [cargando, setCargando] = useState(false);

  // Obtener el total de páginas contando todos los documentos de la colección
  const obtenerTotal = async () => {
    try {
      const snapshot = await getCountFromServer(collection(db, nombreColeccion));
      setTotalPaginas(Math.ceil(snapshot.data().count / itemsPorPagina));
    } catch (error) {
      console.error("Error al obtener el total de páginas:", error);
    }
  };

  // Cargar una página específica
  const cargarPagina = async (numeroPagina) => {
    setCargando(true);

    try {
      let consulta;

      if (numeroPagina === 1) {
        consulta = query(
          collection(db, nombreColeccion),
          orderBy(campoOrden),
          limit(itemsPorPagina)
        );
      } else {
        const documentoAnterior = historialDocs[numeroPagina - 1];

        consulta = query(
          collection(db, nombreColeccion),
          orderBy(campoOrden),
          startAfter(documentoAnterior),
          limit(itemsPorPagina)
        );
      }

      const snapshot = await getDocs(consulta);

      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setData(items);
      setPaginaActual(numeroPagina);

      if (!historialDocs[numeroPagina] && snapshot.docs.length > 0) {
        const ultimoDocumento = snapshot.docs[snapshot.docs.length - 1];
        const nuevoHistorial = [...historialDocs];
        nuevoHistorial[numeroPagina] = ultimoDocumento;
        setHistorialDocs(nuevoHistorial);
      }
    } catch (error) {
      console.error("Error al cargar la página:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    setHistorialDocs([null]);
    obtenerTotal();
    cargarPagina(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nombreColeccion]);

  // Refrescar la página actual (útil después de un alta/edición/baja en el Dashboard)
  const refrescarPagina = () => {
    obtenerTotal();
    cargarPagina(paginaActual);
  };

  return {
    data,
    cargando,
    paginaActual,
    totalPaginas,
    cargarPagina,
    refrescarPagina,
  };
};
