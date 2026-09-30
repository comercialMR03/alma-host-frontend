type LogoMarkProps = {
  className?: string;
};

/**
 * Isotipo + palabra "ALMA" del logo oficial, en trazos vectoriales.
 * Usa currentColor: toma el color del texto del contenedor (text-cream, text-cocoa...).
 * "HOST" se deja fuera a propósito hasta que el diseñador lo entregue en contornos.
 */
export default function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 94.24 102.5"
      fill="currentColor"
      role="img"
      aria-label="Alma Host"
      className={className}
    >
      <polygon points="82.73 61.74 47.12 0 11.5 61.74 47.12 41.16 82.73 61.74" />
      <path d="M13.57,65.43h33.55s33.55,0,33.55,0c-.17,0-33.55-19.37-33.55-19.37,0,0-33.38,19.37-33.55,19.37Z" />
      <path d="M26.13,80.35h2.7s.05,18.52.05,18.52c0,0-.05,1.03.81.92h13.29s0,2.59,0,2.59h-16.74s-.11-22.03-.11-22.03Z" />
      <path d="M46.17,102.33v-22.03s2.59,0,2.59,0l7.99,17.5s.54.86,1.08,0l7.88-17.5h2.48s0,22.03,0,22.03l-2.43.05v-13.29s-.43-1.4-1.19,0l-5.94,13.29h-2.7s-6.04-13.47-6.04-13.47c0-.02-.02-.04-.03-.06-.13-.18-.81-1.09-1.06.03v13.5s-2.65-.05-2.65-.05Z" />
      <path d="M81.6,80.3h2.59s10.05,22.14,10.05,22.14h-2.92s-7.78-17.17-7.78-17.17c0,0-.65-1.62-1.51,0l-7.78,17.17h-3.02s10.37-22.14,10.37-22.14Z" />
      <path d="M10.37,80.3h2.59s10.05,22.14,10.05,22.14h-2.92s-7.78-17.17-7.78-17.17c0,0-.65-1.62-1.51,0l-7.78,17.17H0s10.37-22.14,10.37-22.14Z" />
    </svg>
  );
}
