"use client";

import { useEffect, useRef } from "react";
import styles from "./courseCard.module.css";
import { startCardMotion } from "./startCardMotion";

const CardMotion = ({ children }) => {
  const sceneRef = useRef(null);

  useEffect(() => startCardMotion(sceneRef.current), []);

  return (
    <div ref={sceneRef} className={styles.scene}>
      {children}
    </div>
  );
};

export default CardMotion;
