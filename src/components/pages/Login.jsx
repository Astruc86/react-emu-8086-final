import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./AuthForm.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorLocal, setErrorLocal] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const manejarLogin = async (evento) => {
    evento.preventDefault();
    setErrorLocal(null);

    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      console.error("Código de error de Firebase:", error.code);

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setErrorLocal("Las credenciales ingresadas son incorrectas.");
      } else if (error.code === "auth/invalid-email") {
        setErrorLocal("El email no es válido.");
      } else {
        setErrorLocal(`Error inesperado: ${error.code || "revisá la consola"}`);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <h2 className={styles.titulo}>Iniciar Sesión</h2>

        <form onSubmit={manejarLogin} className={styles.form}>
          <div className={styles.campo}>
            <label className={styles.label}>Correo Electrónico</label>
            <input
              className={styles.input}
              type="email"
              placeholder="tu@email.com"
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
              placeholder="••••••••"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              required
            />
          </div>

          {errorLocal && <p className={styles.errorMessage}>{errorLocal}</p>}

          <button type="submit" className={styles.btnAccion}>
            Ingresar
          </button>

          <div className={styles.footerLink}>
            ¿No estás registrado?{" "}
            <Link to="/registro" className={styles.navLink}>
              Registrate
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
