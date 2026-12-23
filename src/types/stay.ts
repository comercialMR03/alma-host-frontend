/** Fecha sin hora, por ejemplo "2027-01-15". Al ser texto se compara con < y >. */
export type IsoDate = string;

export interface DateRange {
  checkIn: IsoDate | null;
  checkOut: IsoDate | null;
}

export interface CompleteRange {
  checkIn: IsoDate;
  checkOut: IsoDate;
}
