import React from "react";
import styles from "./Menu.module.scss";

const Menu = () => {
  return (
    <div className={styles.container}>
      <iframe src="/GARAZAPRINT.pdf" width="100%" height="100%" style={{ border: "none" }} />
    </div>
  );
};

export default Menu;