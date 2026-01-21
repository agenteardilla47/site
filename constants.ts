import { Table } from './types';

export const TIME_SLOTS = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', 
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
    '11:00 PM', '11:30 PM', '12:00 AM', '12:30 AM', '1:00 AM', '1:30 AM', '2:00 AM'
];

export const POST_MIDNIGHT_TIMES = ['12:00 AM', '12:30 AM', '1:00 AM', '1:30 AM', '2:00 AM'];

export const MAX_GUESTS_PER_BOOKING = 80;

// Added TABLES constant to fix error in components/TableMap.tsx
export const TABLES: Table[] = [
    { id: 't1', name: 'Table 1', capacity: 2, gridColumn: '1 / span 2', gridRow: '1' },
    { id: 't2', name: 'Table 2', capacity: 2, gridColumn: '3 / span 2', gridRow: '1' },
    { id: 't3', name: 'Table 3', capacity: 4, gridColumn: '5 / span 2', gridRow: '1' },
    { id: 't4', name: 'Table 4', capacity: 4, gridColumn: '7 / span 2', gridRow: '1' },
    { id: 't5', name: 'Table 5', capacity: 2, gridColumn: '1 / span 2', gridRow: '3' },
    { id: 't6', name: 'Table 6', capacity: 2, gridColumn: '3 / span 2', gridRow: '3' },
    { id: 't7', name: 'Table 7', capacity: 4, gridColumn: '5 / span 2', gridRow: '3' },
    { id: 't8', name: 'Table 8', capacity: 4, gridColumn: '7 / span 2', gridRow: '3' },
];
