import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../header/Header";
import Footer from "../footer/Footer";
import styles from "./Layout.module.css";
import marioImg from "../../assets/images/cart/mariokart.webp";

const imgPrecarga = new Image();

export const Layout = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    imgPrecarga.src = marioImg;
    imgPrecarga.decode().catch(() => {});
  }, []);

  return (
    <div className={styles.layoutWrapper}>
      <Header />

      <main className={isHome ? styles.mainFull : styles.mainContent}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
