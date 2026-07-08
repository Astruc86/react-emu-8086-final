import React, {
  useState,
  useContext,
  createContext
} from "react";

export const CartContext = createContext();

export const useCart = () => {

  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart debe ser usado dentro de un CartProvider'
    );
  }

  return context;
};

export const CarritoProvider = ({ children }) => {

  const [carrito, setCarrito] = useState([]);

  // AGREGAR PRODUCTO
  const agregarACarrito = (producto, cantidad) => {

    const itemEnCarrito =
      carrito.find(item => item.id === producto.id);

    if (itemEnCarrito) {

      // VALIDAR STOCK
      if (
        itemEnCarrito.cantidad + cantidad >
        producto.stock
      ) {

        alert(
          `No hay suficiente stock disponible`
        );

        return;
      }

      const carritoActualizado = carrito.map(item =>

        item.id === producto.id
          ? {
              ...item,
              cantidad: item.cantidad + cantidad
            }
          : item
      );

      setCarrito(carritoActualizado);

    } else {

      setCarrito(previo => [
        ...previo,
        {
          ...producto,
          cantidad
        }
      ]);
    }
  };

  // VACIAR
  const vaciarCarrito = () => setCarrito([]);

  // ELIMINAR UN PRODUCTO PUNTUAL DEL CARRITO
  const eliminarProducto = (productoId) => {
    setCarrito(previo =>
      previo.filter(item => item.id !== productoId)
    );
  };

  // TOTAL ITEMS
  const obtenerCantidadTotal = () => {

    return carrito.reduce(
      (acum, item) =>
        acum + item.cantidad,
      0
    );
  };

  // TOTAL $
  const obtenerTotalPrecio = () => {

    return carrito.reduce(
      (acum, item) =>
        acum + item.precio * item.cantidad,
      0
    );
  };

  // OBTENER CANTIDAD DE UN PRODUCTO
  const obtenerCantidadProducto = (productoId) => {

    const producto =
      carrito.find(item => item.id === productoId);

    return producto ? producto.cantidad : 0;
  };

  // INCREMENTAR
  const incrementarCantidad = (
    productoId,
    stock
  ) => {

    setCarrito(prev =>
      prev.map(item => {

        if (item.id === productoId) {

          // VALIDAR STOCK
          if (item.cantidad >= stock) {
            return item;
          }

          return {
            ...item,
            cantidad: item.cantidad + 1
          };
        }

        return item;
      })
    );
  };

  // DECREMENTAR
  const decrementarCantidad = (productoId) => {

    setCarrito(previo =>

      previo
        .map(item =>

          item.id === productoId
            ? {
                ...item,
                cantidad: item.cantidad - 1
              }
            : item
        )
        .filter(item => item.cantidad > 0)
    );
  };

  return (

    <CartContext.Provider
      value={{
        carrito,
        agregarACarrito,
        vaciarCarrito,
        eliminarProducto,
        obtenerCantidadTotal,
        obtenerTotalPrecio,
        incrementarCantidad,
        decrementarCantidad,
        obtenerCantidadProducto
      }}
    >

      {children}

    </CartContext.Provider>
  );
};
