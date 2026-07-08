import { useState } from 'react';
import estilos from './Item.module.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Item({ nombre, stock, precio, emoji, imagen, categoria, id }) {

  const [cantidad, setCantidad] = useState(0);

  const { agregarACarrito } = useCart();

  const incrementar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad + 1);
    }
  };

  const decrementar = () => {
    if (cantidad > 0) {
      setCantidad(cantidad - 1);
    }
  };

  const manejarAgregarACarrito = () => {

    const producto = {
      id,
      nombre,
      precio,
      emoji,
      imagen,
      categoria,
      stock
};

    if (cantidad >= 1) {
      agregarACarrito(producto, cantidad);

      alert(
        `Se agregó ${nombre} x${cantidad} al carrito`
      );

      setCantidad(0);
    }
  };

  return (
    <article className={estilos.card}>

      {/* IMAGEN (o EMOJI como respaldo si el producto no tiene imagen cargada) */}
      <Link to={`/producto/${id}`} className={estilos.imageWrapper}>

        {imagen ? (
          <img
            src={imagen}
            alt={nombre}
            className={estilos.imagenProducto}
          />
        ) : (
          <div className={estilos.emojiContainer}>
            <span className={estilos.emoji}>
              {emoji}
            </span>
          </div>
        )}

      </Link>

      <div className={estilos.body}>

        <div className={estilos.header}>

          <Link
            to={`/producto/${id}`}
            className={estilos.nombreLink}
          >
            <h2 className={estilos.nombre}>
              {nombre}
            </h2>
          </Link>

        </div>

        {categoria && (
          <span className={estilos.categoriaBadge}>
            {categoria}
          </span>
        )}

        <p className={estilos.precio}>
          <span className={estilos.moneda}>ARS</span>

          {Number(precio).toLocaleString('es-AR')}
        </p>

        <p className={estilos.stock}>
          {stock > 0
            ? <>{stock} disponibles</>
            : <span className={estilos.sinStock}>
                Sin stock
              </span>
          }
        </p>

        <div className={estilos.cantidadWrapper}>

          <button
            onClick={decrementar}
            className={estilos.btnCantidad}
            disabled={cantidad === 0}
          >
            -
          </button>

          <span className={estilos.cantidad}>
            {cantidad}
          </span>

          <button
            onClick={incrementar}
            className={estilos.btnCantidad}
            disabled={cantidad >= stock}
          >
            +
          </button>

        </div>

        <button
          onClick={manejarAgregarACarrito}
          className={estilos.btnDetalle}
          disabled={cantidad <= 0}
        >
          Agregar al carrito
        </button>

      </div>

    </article>
  );
}

export default Item;
