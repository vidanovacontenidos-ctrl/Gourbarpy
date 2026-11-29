import Image from "next/image";

interface LogoProps {
  /** Alto del logo en píxeles (el ancho se calcula solo). */
  height?: number;
  className?: string;
  priority?: boolean;
  /** Se mantiene por compatibilidad: el logo oficial ya está pensado para fondo oscuro. */
  light?: boolean;
}

/** Logo oficial de GourBar Gastrobar (versión para fondo oscuro, sin fondo). */
export function Logo({ height = 44, className = "", priority = false }: LogoProps) {
  const ratio = 958 / 572;
  return (
    <Image
      src="/images/logo-gourbar.webp"
      alt="GourBar Gastrobar"
      width={Math.round(height * ratio)}
      height={height}
      priority={priority}
      className={`h-auto select-none ${className}`}
      style={{ height, width: "auto" }}
    />
  );
}
