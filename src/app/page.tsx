export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-5xl uppercase tracking-[0.2em] md:text-7xl">
        Alma
      </h1>
      <p className="text-xs uppercase tracking-[0.5em] text-taupe">Host</p>
      <p className="max-w-md italic">
        Elegancia que se siente, comodidad que se vive
      </p>
      <a
        href="#"
        className="rounded-full bg-cocoa px-8 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-taupe"
      >
        Reservar
      </a>
    </main>
  );
}
