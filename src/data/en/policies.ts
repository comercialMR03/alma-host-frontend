import type { Policy } from "@/types/policy";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";

export const policies: Policy[] = [
  {
    slug: "reserva",
    title: "Booking policy",
    shortTitle: "Booking",
    groups: [
      {
        title: "Advance notice",
        items: [
          "Bookings must be made at least 24 hours in advance.",
          "Last-minute bookings are subject to availability and to express confirmation by the host.",
        ],
      },
      {
        title: "Confirmation and payment",
        items: [
          "All bookings are confirmed with payment of 50% of the total cost of the stay.",
          "The remaining balance (50%) is paid 24 hours before arrival.",
          "Accepted payment methods: bank transfer or cash.",
          "Until the deposit is paid, the booking is not considered confirmed and the dates are not held.",
        ],
      },
      {
        title: "Cancellations",
        items: [
          "More than 10 days in advance: full refund of the amount paid.",
          "Between 3 and 6 days before: 50% of the amount paid is retained.",
          "Less than 48 hours before, or no-show: no refund.",
        ],
      },
      {
        title: "Date changes",
        items: [
          "One date change is allowed without penalty, provided you notify us at least 72 hours in advance and there is availability.",
          "Changes made less than 72 hours in advance are subject to penalties or to the current cancellation policy.",
        ],
      },
      {
        title: "Number of guests",
        items: [
          "The number of people must match the number stated in the booking.",
          "If more people arrive than allowed, an additional charge will apply or the booking may be cancelled without a refund.",
        ],
      },
      {
        title: "Security deposit and damage",
        items: [
          "In some cases we will ask for a security deposit, which is returned after the accommodation has been checked.",
          "Guests are responsible for any damage caused during their stay.",
        ],
      },
    ],
  },
  {
    slug: "alojamiento",
    title: "Accommodation policy",
    shortTitle: "Accommodation",
    groups: [
      {
        title: "Check-in and check-out times",
        items: [
          `Check-in: from ${formatTime(site.checkIn, "en")}`,
          `Check-out: until ${formatTime(site.checkOut, "en")}`,
          "Early check-in and late check-out are subject to availability and may incur additional charges.",
        ],
      },
      {
        title: "Capacity and visitors",
        items: [
          "The number of guests must not exceed the maximum capacity stated in the booking.",
          "Additional visitors are not allowed without prior authorization from the host.",
          "Events and celebrations: held only by prior arrangement. Message us on WhatsApp to ask about dates, space and price.",
        ],
      },
      {
        title: "Cleaning and use of the space",
        items: [
          "The accommodation must be kept reasonably clean and tidy, out of respect for the next guests.",
          "Moving the furniture or making changes to the space is not allowed without authorization.",
          "Trash must be placed only in the designated bins.",
          "In case of damage, loss or misuse of furniture, equipment or facilities, the cost of repair or replacement will be charged to the guest responsible.",
        ],
      },
      {
        title: "Prohibited",
        items: [
          "Smoking inside the accommodation is prohibited (there are designated outdoor areas).",
          "Pets are not allowed, except by prior agreement.",
          "The use of illegal drugs or illicit substances is strictly prohibited anywhere in the accommodation.",
        ],
      },
      {
        title: "Noise and neighbors",
        items: [
          "Please respect quiet hours between 10:00 PM and 8:00 AM.",
          "Avoid loud noise that could disturb the neighbors or the residential area.",
        ],
      },
      {
        title: "Early termination",
        items: [
          "We reserve the right to cancel the stay without a refund in the event of a serious breach of these policies.",
          "This also applies to violent, illegal or disrespectful behavior toward neighbors or staff.",
          "It also applies if the accommodation is used for unauthorized purposes (for example, commercial filming or subletting).",
        ],
      },
    ],
  },
  {
    slug: "areas-comunes",
    title: "Common areas policy",
    shortTitle: "Common areas",
    intro:
      "These rules apply to the reception, the work room and the terrace. They are meant to ensure a comfortable, elegant and respectful stay for all our guests.",
    groups: [
      {
        title: "General rules",
        items: [
          "The common areas are for registered guests only.",
          "Be courteous and respectful toward other guests and staff.",
          "Avoid loud noise, loud music or any activity that disturbs the peace.",
          "Take care of the furniture, decoration and equipment. Any damage is the guest's responsibility.",
          "Leave the space as you found it. Do not leave trash or food on tables or in shared areas.",
          "Food and drinks are allowed only in the designated areas. Glass containers are not allowed on the terrace.",
        ],
      },
      {
        title: "Work room",
        items: [
          "Keep quiet and maintain a professional atmosphere.",
          "Do not use the space for longer than necessary at busy times.",
        ],
      },
      {
        title: "Terrace",
        items: [
          "For leisure and social use during opening hours, from 9:00 AM to 11:00 PM.",
          "Smoking is prohibited outside the designated areas.",
        ],
      },
      {
        title: "Pool",
        items: [
          `Hours: ${formatTime(site.pool.open, "en")} to ${formatTime(site.pool.close, "en")}.`,
          "For guests only, by prior arrangement.",
        ],
      },
      {
        title: "Safety and compliance",
        items: [
          `Look after your belongings: ${site.name} is not responsible for personal items left behind.`,
          "Failure to follow these policies may limit your access to the common areas.",
        ],
      },
    ],
  },
];
