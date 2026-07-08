import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase/config";
import styles from "./AuthForm.module.css";

const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const manejarRegistro = async (evento) => {
    evento.preventDefault();
    setError(null);

    try {
      // Creamos el usuario en Firebase Authentication
      const userCredential = await signup(email, password);
      const usuarioCreado = userCredential.user;

      // Creamos su documento en la colección "cliente", usando su UID como ID del documento
      await setDoc(doc(db, "cliente", usuarioCreado.uid), {
        nombre,
        email,
        rol: "usuario", // Todo el que se registra desde la web es usuario común por defecto
      });

      navigate("/");
    } catch (error) {
      console.error("Error en el registro:", error.code);

      if (error.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo ya está registrado. ¿Querés ir a iniciar sesión?"
        );
        if (quiereLoguearse) navigate("/login");
      } else if (error.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres.");
      } else {
        setError("Ocurrió un error al registrarse. Intentá de nuevo.");
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <h2 className={styles.titulo}>Crear Cuenta</h2>

        <form onSubmit={manejarRegistro} className={styles.form}>
          <div className={styles.campo}>
            <label className={styles.label}>Nombre Completo</label>
            <input
              className={styles.input}
              type="text"
              placeholder="Juan Pérez"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              required
            />
          </div>

          <div className={styles.campo}>
            <label className={styles.label}>Correo Electrónico</label>
            <input
              className={styles.input}
              type="email"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              required
            />
          </div>

          <div className={styles.campo}>
            <label className={styles.label}>Contraseña</label>
            <input
              className={styles.input}
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              required
            />
          </div>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <button type="submit" className={styles.btnAccion}>
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registro;
