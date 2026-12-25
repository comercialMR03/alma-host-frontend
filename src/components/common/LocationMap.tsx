import type { ReactNode } from "react";
import { getDictionary } from "@/data/dictionary";
import { mainRoads, streets, water } from "@/data/map-shapes";
import { site } from "@/lib/site";

interface MarkProps {
  x: number;
  y: number;
  children: ReactNode;
}

/** Dibujo centrado en su ubicación real, más grande en celular. */
function Mark({ x, y, children }: MarkProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="scale-150 md:scale-100">{children}</g>
    </g>
  );
}

const palms = [
  [-250, -250, 1.2],
  [-205, -225, 0.9],
  [-60, -330, 1.1],
  [40, -215, 0.9],
  [-500, -110, 1.1],
  [-460, -85, 0.8],
  [-190, 175, 0.9],
];

const labelClass =
  "fill-cocoa stroke-[7px] stroke-[#f3ece1] [paint-order:stroke] text-[34px] md:text-[21px]";

/** Mapa ilustrado: Alma Host y lo que hay cerca, en sus posiciones reales. */
export default async function LocationMap() {
  const { mapCopy } = await getDictionary();

  return (
    <svg
      viewBox="-570 -450 800 690"
      role="img"
      aria-label={mapCopy.label}
      className="block h-auto w-full bg-[#f3ece1] text-cocoa"
    >
      <g className="fill-[#c5d8d6]">
        {water.map((points) => (
          <polygon key={points.slice(0, 20)} points={points} />
        ))}
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="6">
          {streets.map((points) => (
            <polyline key={points} points={points} />
          ))}
        </g>
        <g strokeWidth="12">
          {mainRoads.map((points) => (
            <polyline key={points} points={points} />
          ))}
        </g>
      </g>

      {/* Selva: solo decorativa */}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-45"
      >
        {palms.map(([x, y, size]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${size})`}
            d="M-2 34q3-18 0-34M3 34q3-18-1-34M0 0c-8-9-18-10-26-3 9 5 18 7 26 3ZM0 0c9-8 18-8 26-1-8 6-17 6-26 1ZM0-1c-8-7-11-16-8-25 9 6 12 15 8 25ZM1 0c-1-11 5-19 14-22 2 10-3 18-14 22Z"
          />
        ))}
      </g>

      {/* 1 km alrededor de Alma Host */}
      <circle
        r="100"
        className="fill-brick/8 stroke-brick"
        strokeWidth="2"
        strokeDasharray="7 7"
      />
      <text
        y="-112"
        textAnchor="middle"
        className="fill-brick font-medium text-[28px] md:text-[17px]"
      >
        1 km
      </text>

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Bote en la laguna */}
        <Mark x={-430} y={-322}>
          <path
            d="M-34 6h68q-6 18-20 18h-30q-14 0-18-18Z"
            fill="currentColor"
          />
          <path d="M-20 6v-20h36V6M-26-14h48" />
          <path d="M-40 32q7-6 14 0t14 0 14 0 14 0 14 0 14 0" />
        </Mark>
        {/* Avión */}
        <Mark x={-438} y={99}>
          <path
            d="M0-30q5 0 5 10v12l28 18v7L5 9v14l9 7v5L0 31l-14 4v-5l9-7V9l-28 8v-7L-5-8v-12q0-10 5-10Z"
            fill="currentColor"
          />
        </Mark>
        {/* Plaza y catedral */}
        <Mark x={16} y={79}>
          <path
            d="M-15 17V1h6v-6l9-8 9 8v6h6v16Z"
            fill="currentColor"
            stroke="#f3ece1"
            strokeWidth="1.6"
          />
          <path d="M0-13v-12M-4.5-20.5h9" />
          <path
            d="M-3.5 17V9a3.5 3.5 0 0 1 7 0v8Z"
            fill="#f3ece1"
            stroke="none"
          />
        </Mark>
        {/* Reloj Público, en el malecón. El origen es la base de la torre */}
        <Mark x={56} y={126}>
          <path
            d="M-9 0v-34h18V0ZM-11-34 0-47l11 13Z"
            fill="currentColor"
            stroke="#f3ece1"
            strokeWidth="1.6"
          />
          <circle cy="-24" r="5.5" fill="#f3ece1" stroke="none" />
          <path d="M0-27.5v3.5h2.8" strokeWidth="1.5" />
          <path d="M-14 0h28" />
        </Mark>
        {/* Alma Host */}
        <Mark x={0} y={0}>
          <circle r="25" className="fill-brick stroke-white" />
          <path d="M-11 9 0-11 11 9" stroke="#fff" strokeWidth="3.4" />
        </Mark>
        {/* Hacia San Francisco */}
        <path d="M-505-392l-34-32m0 20v-20h20" />
      </g>

      <text
        x="-36"
        y="-34"
        textAnchor="end"
        className={`${labelClass} font-semibold`}
      >
        {site.name}
      </text>
      <text x="-12" y="98" textAnchor="end" className={labelClass}>
        {mapCopy.square}
      </text>
      {/* En celular va debajo de la torre: al lado no entra */}
      <text
        x="78"
        y="116"
        className={`${labelClass} max-md:translate-x-[34px] max-md:translate-y-[54px] max-md:[text-anchor:middle]`}
      >
        {mapCopy.clock}
      </text>
      <text
        x="-438"
        y="172"
        textAnchor="middle"
        className={`${labelClass} max-md:translate-y-6`}
      >
        {mapCopy.airport}
      </text>
      <text x="-376" y="-318" className={labelClass}>
        {mapCopy.lagoon}
      </text>
      <text x="-490" y="-408" className={labelClass}>
        {mapCopy.boat}
      </text>
    </svg>
  );
}
