import { AirVent, ShowerHead, SoapDispenserDroplet, Wifi } from "lucide-react";
import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    name: "Aire acondicionado",
    description: "Habitaciones climatizadas para tu comodidad.",
    Icon: AirVent,
  },
  {
    name: "Agua caliente",
    description: "Disponible las 24 horas del día.",
    Icon: ShowerHead,
  },
  {
    name: "Amenities",
    description: "Artículos necesarios para tu estadía.",
    Icon: SoapDispenserDroplet,
  },
  {
    name: "Wifi de alta velocidad",
    description: "Conexión estable en todas las áreas.",
    Icon: Wifi,
  },
];
