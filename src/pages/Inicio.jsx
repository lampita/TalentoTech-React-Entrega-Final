import styles from "./Inicio.module.css";

export const Inicio = () => {
  const juegosImgs = [
    "/images/landing/pic_01.webp",
    "/images/landing/pic_02.jpg",
    "/images/landing/pic_03.jpg",
    "/images/landing/pic_04.jpg",
    "/images/landing/pic_21.jpg",
  ];

  const accesoriosImgs = [
    "/images/landing/pic_15.avif",
    "/images/landing/pic_16.avif",
    "/images/landing/pic_19.jpg",
    
    "/images/landing/pic_07.jpg",
  ];

  return (
    <>
      <section className={styles.heroSection}>
        <img
          src="/images/landing/pic_09.webp"
          alt="Banner principal PS4Store"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div>

        <div className={styles.heroLogo}>
          PS4<span>Store</span>
        </div>
      </section>

      <section className={styles.featureSection}>
        <div className={styles.accordionHalf}>
          <div className={styles.accordionContainer}>
            {juegosImgs.map((src, index) => (
              <div key={index} className={styles.accordionItem}>
                <img src={src} alt={`Juego ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.textHalf}>
          <h2 className="display-6 fw-bold mb-3">Un universo de juegos </h2>
          <p className="lead text-muted">
            Descubre nuestra selección. Un surtido completo de
            géneros para todas las edades y estados de ánimo.
          </p>
        </div>
      </section>

      <section className={`${styles.featureSection} ${styles.reverseSection}`}>
        <div className={styles.accordionHalf}>
          <div className={styles.accordionContainer}>
            {accesoriosImgs.map((src, index) => (
              <div key={index} className={styles.accordionItem}>
                <img src={src} alt={`Accesorio ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.textHalf}>
          <h2 className="display-6 fw-bold mb-3">Accesorios y Periféricos</h2>
          <p className="lead text-muted">
            Equipa tu espacio favorito con los mejores accesorios. Controles
            ergonómicos, volantes, auriculares y complementos para una
            experiencia inmersiva.
          </p>
        </div>
      </section>
    </>
  );
};

export default Inicio;
