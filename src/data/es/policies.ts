import type { Policy } from "@/types/policy";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";

export const policies: Policy[] = [
  {
    slug: "reserva",
    title: "Política de reserva",
    shortTitle: "Reserva",
    groups: [
      {
        title: "Anticipación de la reserva",
        items: [
          "Las reservas deben realizarse con al menos 24 horas de anticipación.",
          "Las reservas de último minuto están sujetas a disponibilidad y a confirmación expresa del anfitrión.",
        ],
      },
      {
        title: "Confirmación y pago",
        items: [
          "Todas las reservas se confirman con el pago del 50 % del total del alojamiento.",
          "El saldo restante (50 %) se cancela 24 horas antes de la llegada.",
          "Métodos de pago aceptados: transferencia bancaria o efectivo.",
          "Sin el abono del adelanto, la reserva no se considera confirmada ni se bloquean las fechas.",
        ],
      },
      {
        title: "Cancelaciones",
        items: [
          "Con más de 10 días de anticipación: reembolso total del monto pagado.",
          "Entre 3 y 6 días antes: se retiene el 50 % del monto abonado.",
          "Con menos de 48 horas o no-show: no hay reembolso.",
        ],
      },
      {
        title: "Cambios de fecha",
        items: [
          "Se permite un cambio de fecha sin penalidad, siempre que se notifique con al menos 72 horas de anticipación y haya disponibilidad.",
          "Los cambios con menos de 72 horas de anticipación están sujetos a penalidades o a la política de cancelación vigente.",
        ],
      },
      {
        title: "Número de huéspedes",
        items: [
          "El número de personas debe coincidir con lo indicado en la reserva.",
          "Si llegan más personas de las permitidas, se aplicará un cargo adicional o se podrá anular la reserva sin derecho a reembolso.",
        ],
      },
      {
        title: "Garantías y daños",
        items: [
          "En algunos casos se solicitará un depósito de garantía, que será devuelto tras la revisión del alojamiento.",
          "El huésped es responsable por cualquier daño causado durante su estadía.",
        ],
      },
    ],
  },
  {
    slug: "alojamiento",
    title: "Política de alojamiento",
    shortTitle: "Alojamiento",
    groups: [
      {
        title: "Horario de ingreso y salida",
        items: [
          `Check-in: desde las ${formatTime(site.checkIn, "es")}`,
          `Check-out: hasta las ${formatTime(site.checkOut, "es")}`,
          "El ingreso anticipado o la salida tardía están sujetos a disponibilidad y pueden generar cargos adicionales.",
        ],
      },
      {
        title: "Capacidad y visitantes",
        items: [
          "El número de huéspedes no debe exceder la capacidad máxima indicada en la reserva.",
          "No se permiten visitas adicionales sin autorización previa del anfitrión.",
          "Eventos y celebraciones: se realizan solo con coordinación previa. Escríbenos por WhatsApp para consultar fecha, espacio y precio.",
        ],
      },
      {
        title: "Limpieza y uso del espacio",
        items: [
          "El alojamiento debe mantenerse en condiciones razonables de orden y limpieza, por respeto a los siguientes huéspedes.",
          "No está permitido mover el mobiliario ni realizar modificaciones en el espacio sin autorización.",
          "La basura debe depositarse únicamente en los tachos designados.",
          "En caso de daños, pérdidas o mal uso de muebles, equipos o instalaciones, el costo de reparación o reposición será cargado al huésped responsable.",
        ],
      },
      {
        title: "Prohibiciones",
        items: [
          "Prohibido fumar dentro del alojamiento (hay zonas designadas en el exterior).",
          "No se permiten mascotas, salvo acuerdo previo.",
          "Está terminantemente prohibido el consumo de drogas ilegales o sustancias ilícitas en cualquier área del alojamiento.",
        ],
      },
      {
        title: "Ruidos y convivencia",
        items: [
          "Respetar el horario de silencio entre las 10:00 p. m. y las 8:00 a. m.",
          "Evitar ruidos fuertes que puedan afectar la tranquilidad de los vecinos o del entorno residencial.",
        ],
      },
      {
        title: "Terminación anticipada",
        items: [
          "Nos reservamos el derecho de cancelar la estadía sin reembolso en caso de incumplimiento grave de estas políticas.",
          "También en caso de comportamiento violento, ilegal o irrespetuoso hacia vecinos o personal.",
          "O si el alojamiento se usa con fines distintos a los autorizados (por ejemplo, grabaciones comerciales o subarriendo).",
        ],
      },
    ],
  },
  {
    slug: "areas-comunes",
    title: "Política de áreas comunes",
    shortTitle: "Áreas comunes",
    intro:
      "Estas normas aplican a la recepción, la sala de trabajo y la terraza. Su propósito es asegurar una estadía cómoda, elegante y respetuosa para todos nuestros huéspedes.",
    groups: [
      {
        title: "Normas generales",
        items: [
          "Las áreas comunes son de uso exclusivo para huéspedes registrados.",
          "Mantén un comportamiento cordial y respetuoso hacia otros huéspedes y el personal.",
          "Evita ruidos fuertes, música a alto volumen o cualquier actividad que perturbe la tranquilidad.",
          "Cuida el mobiliario, la decoración y los equipos. Cualquier daño será responsabilidad del huésped.",
          "Deja el espacio en el mismo estado en que lo encontraste. No dejes basura ni alimentos en mesas ni áreas compartidas.",
          "El consumo de alimentos y bebidas está permitido solo en las áreas designadas. No se permiten envases de vidrio en la terraza.",
        ],
      },
      {
        title: "Sala de trabajo",
        items: [
          "Mantén el silencio y un ambiente profesional.",
          "No ocupes el espacio más tiempo del necesario en momentos de alta demanda.",
        ],
      },
      {
        title: "Terraza",
        items: [
          "Uso recreativo y social dentro del horario establecido, de 9:00 a. m. a 11:00 p. m.",
          "Prohibido fumar fuera de las zonas designadas.",
        ],
      },
      {
        title: "Piscina",
        items: [
          `Horario: de ${formatTime(site.pool.open, "es")} a ${formatTime(site.pool.close, "es")}.`,
          "Uso exclusivo para huéspedes, con coordinación previa.",
        ],
      },
      {
        title: "Seguridad y cumplimiento",
        items: [
          `Cuida tus pertenencias: ${site.name} no se responsabiliza por objetos personales olvidados.`,
          "El incumplimiento de estas políticas puede limitar el acceso a las áreas comunes.",
        ],
      },
    ],
  },
];
