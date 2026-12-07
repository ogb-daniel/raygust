import { type ReactNode } from "react";
import clsx from "clsx";
import styles from "./features.module.css";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  illustration: ReactNode;
  wide?: boolean;
}

export default function FeatureCard({
  icon,
  title,
  description,
  illustration,
  wide = false,
}: FeatureCardProps) {
  return (
    <div className={clsx(wide ? styles.cardWide : styles.card, "feature-card opacity-0")}>
      <div className={styles.illustration}>
        <div className="feature-showcase opacity-0 w-full h-full flex items-end justify-center pt-5 px-3">
          {illustration}
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.icon}>{icon}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
