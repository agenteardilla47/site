export type Zone = 'left' | 'right';
export type ViewPreference = 'sea' | 'standard';

// Added Table interface to fix error in components/TableMap.tsx
export interface Table {
  id: string;
  name: string;
  capacity: number;
  gridColumn: string;
  gridRow: string;
}

export interface Booking {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guestCount: number;
  zone: Zone;
  view: ViewPreference;
  customerName: string;
  customerContact: string;
  // Added tableId property used by BookingContext and TableMap
  tableId?: string;
}
