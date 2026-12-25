import Image from "next/image";
import styles from "./arrival-preloader.module.css";

export default function ArrivalPreloader({
  brand,
  location,
}: {
  brand: string;
  location: string;
}) {
  return (
    <div className={styles.preloader} aria-hidden="true">
      <Image
        src="/hero-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.shade} />
      <div className={styles.identity}>
        <p className={styles.location}>{location}</p>
        <p className={styles.brand}>{brand}</p>
        <div className={styles.line} />
      </div>
    </div>
  );
}
