import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Nav.module.css';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Nav = () => {

  const { obtenerCantidadTotal } = useCart();
  const { user, logout } = useAuth();
  const totalItems = obtenerCantidadTotal();
  const navigate = useNavigate();

  // ESTADO DEL MENU HAMBURGUESA (mobile)
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  const manejarLogout = async () => {
    cerrarMenu();
    await logout();
    navigate('/');
  };

  return (
    <nav className={styles.navContainer}>

      {/* LOGO / NOMBRE */}
      <Link to="/" className={styles.logo} onClick={cerrarMenu}>
        💾 Tienda EMU8086
      </Link>

      {/* BOTON HAMBURGUESA (solo visible en mobile, lo controla el CSS) */}
      <button
        className={styles.hamburguesa}
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuAbierto}
      >
        {menuAbierto ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* LINKS */}
      <ul className={`${styles.navList} ${menuAbierto ? styles.navListAbierto : ''}`}>
        <li>
          <Link to="/" className={styles.navLink} onClick={cerrarMenu}>
            Inicio
          </Link>
        </li>

        <li>
          <Link to="/productos" className={styles.navLink} onClick={cerrarMenu}>
            Procesadores
          </Link>
        </li>

        <li>
          <Link to="/contacto" className={styles.navLink} onClick={cerrarMenu}>
            Contacto
          </Link>
        </li>

        {/* SOLO ADMIN VE EL DASHBOARD */}
        {user?.rol === 'admin' && (
          <li>
            <Link to="/dashboard" className={styles.navLink} onClick={cerrarMenu}>
              Dashboard
            </Link>
          </li>
        )}

        {/* SESION */}
        {user ? (
          <li className={styles.sesionItem}>
            <span className={styles.saludo}>Hola, {user.nombre}</span>
            <button className={styles.btnLogout} onClick={manejarLogout}>
              Cerrar sesión
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login" className={styles.navLink} onClick={cerrarMenu}>
              Ingresar
            </Link>
          </li>
        )}
      </ul>

      {/* CARRITO */}
      <Link to="/carrito" className={styles.cart} onClick={cerrarMenu}>
        🛒

        {totalItems > 0 && (
          <span className={styles.cartCount}>
            {totalItems}
          </span>
        )}
      </Link>

    </nav>
  );
};

export default Nav;
