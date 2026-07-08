import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const RutasProtegidas = ({ children, rolesPermitidos }) => {

  const { user } = useAuth();

  // Si no hay usuario logueado, mandamos a loguear
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si se exigen roles específicos (ej: admin) y el usuario no lo tiene, lo rebotamos al Inicio
  if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/" replace />;
  }

  // Si pasó todos los filtros, lo dejamos ver la pantalla protegida
  return <>{children}</>;
};

export default RutasProtegidas;
