import React from "react";
import styles from "./UserProfile.module.css";

export default function UserProfile({
  name = "Guest",
  role = "Learner",
  avatarSrc,
}) {
  const src = avatarSrc || "https://placehold.co/100x100?text=User";

  return (
    <div className={styles.card}>
      <img className={styles.avatar} src={src} alt={name} />

      <div className={styles.info}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.role}>{role}</p>
      </div>
    </div>
  );
}
