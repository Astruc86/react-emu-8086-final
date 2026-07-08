import styles from './Footer.module.css';

const Footer = () => {

  const anioActual = new Date().getFullYear();

  return (
    <footer className={styles.footer}>

      <h2 className={styles.title}>
        💾 Tienda EMU8086
      </h2>

      <p className={styles.description}>
        Tienda especializada en procesadores Intel y AMD.
      </p>

      {/* TARJETAS */}
      <div className={styles.cardsContainer}>

        <div className={styles.card}>
          <h3>Integrante 1</h3>
          <p>Frontend Developer</p>
        </div>

        <div className={styles.card}>
          <h3>Integrante 2</h3>
          <p>Backend Developer</p>
        </div>

        <div className={styles.card}>
          <h3>Integrante 3</h3>
          <p>UX/UI Designer</p>
        </div>

      </div>

      <hr className={styles.divider} />

      <p className={styles.copyright}>
        © {anioActual} Tienda EMU8086 - Todos los derechos reservados.
      </p>

    </footer>
  );
};

export default Footer;