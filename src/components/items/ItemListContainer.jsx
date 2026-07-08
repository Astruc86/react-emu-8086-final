import ItemList from './ItemList';
import Paginacion from '../Paginacion';
import { usePagination } from '../../hooks/usePaginacion';
import estilos from './ItemListContainer.module.css';

const ItemListContainer = () => {

  const {
    data: productos,
    cargando,
    paginaActual,
    totalPaginas,
    cargarPagina,
  } = usePagination('productos', 'nombre', 3);

  if (cargando && productos.length === 0) {
    return (
      <div className={estilos.estadoWrapper}>
        <div className={estilos.spinner} aria-label="Cargando" />
        <p className={estilos.estadoTexto}>Cargando productos…</p>
      </div>
    );
  }

  return (
    <main className={estilos.contenedor}>
      <header className={estilos.encabezado}>
        <h1 className={estilos.titulo}>Productos</h1>
      </header>

      <ItemList productos={productos} />

      <Paginacion
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        cargarPagina={cargarPagina}
        cargando={cargando}
      />
    </main>
  );
};

export default ItemListContainer;
