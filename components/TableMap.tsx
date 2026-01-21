import React, { useState } from 'react';
import { Table } from '../types';
import { TABLES, POST_MIDNIGHT_TIMES } from '../constants';
import { useBookingContext } from '../context/BookingContext';

interface TableMapProps {
    selectedDate: Date;
    selectedTime: string;
    onTableSelect: (table: Table) => void;
}

const TableMap: React.FC<TableMapProps> = ({ selectedDate, selectedTime, onTableSelect }) => {
    const { isTableBooked } = useBookingContext();
    const [capacityFilter, setCapacityFilter] = useState<number | null>(null);

    const isPostMidnight = POST_MIDNIGHT_TIMES.includes(selectedTime);
    const bookingDate = new Date(selectedDate);
    if (isPostMidnight) {
        bookingDate.setDate(bookingDate.getDate() + 1);
    }
    const dateStr = bookingDate.toISOString().split('T')[0];

    const filterOptions = [
        { label: 'All Seats', value: null },
        { label: '2 Seats', value: 2 },
        { label: '4 Seats', value: 4 },
    ];

    return (
        <div className="animate-slide-in-up">
            <h3 className="text-xl font-semibold mb-2 text-center">Select an Available Table</h3>
            
            {/* Filter controls */}
            <div className="flex justify-center items-center gap-2 mb-6">
                <span className="text-sm text-brand-muted mr-2">Filter by capacity:</span>
                <div className="flex items-center bg-brand-bg rounded-lg p-1">
                    {filterOptions.map(option => (
                        <button
                            key={option.label}
                            onClick={() => setCapacityFilter(option.value)}
                            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 ${
                                capacityFilter === option.value
                                    ? 'bg-brand-primary text-white'
                                    : 'text-brand-text/70 hover:bg-brand-muted/30'
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-brand-bg p-4 sm:p-6 rounded-lg relative overflow-x-auto">
                <div className="grid grid-cols-12 grid-rows-6 gap-2 min-w-[500px] min-h-[350px] sm:min-h-[400px]">
                    {TABLES.map(table => {
                        const booked = isTableBooked(dateStr, selectedTime, table.id);
                        const matchesFilter = capacityFilter === null || table.capacity === capacityFilter;
                        
                        let tableClasses = 'flex flex-col items-center justify-center rounded-md text-xs sm:text-sm font-bold border-2 transition-all duration-300 transform ';

                        if (booked) {
                            tableClasses += 'bg-red-900/50 border-red-700 text-gray-500 cursor-not-allowed';
                        } else if (matchesFilter) {
                            tableClasses += 'bg-brand-primary/30 border-brand-primary hover:bg-brand-primary/80 hover:border-brand-primary hover:scale-105 cursor-pointer text-white';
                        } else {
                            // Style for tables that don't match the filter
                            tableClasses += 'bg-brand-surface border-brand-muted/50 text-brand-muted/50 cursor-not-allowed opacity-50';
                        }

                        return (
                            <button
                                key={table.id}
                                style={{ gridColumn: table.gridColumn, gridRow: table.gridRow }}
                                className={tableClasses}
                                onClick={() => !booked && matchesFilter && onTableSelect(table)}
                                disabled={booked || !matchesFilter}
                                aria-label={booked ? `${table.name} is booked` : !matchesFilter ? `${table.name} does not match filter` : `Select ${table.name}`}
                            >
                                <span>{table.name}</span>
                                <span className="text-xs opacity-70">({table.capacity} seats)</span>
                            </button>
                        );
                    })}
                     {/* Decorative elements */}
                    <div className="col-start-1 col-span-5 row-start-2 border-t-2 border-dashed border-brand-muted/50 flex items-center justify-center text-brand-muted text-xs pointer-events-none">Bar</div>
                    <div className="col-start-9 col-span-1 row-start-1 row-span-5 border-l-2 border-dashed border-brand-muted/50 flex items-center justify-center pointer-events-none" style={{writingMode: 'vertical-rl', textOrientation: 'mixed'}}><span className="rotate-180">Kitchen</span></div>
                    <div className="col-start-12 col-span-1 row-start-1 row-span-5 border-l-2 border-dashed border-brand-muted/50 flex items-center justify-center pointer-events-none" style={{writingMode: 'vertical-rl', textOrientation: 'mixed'}}><span className="rotate-180">Patio</span></div>
                </div>
            </div>
             <p className="text-center text-sm text-brand-muted mt-4 sm:hidden">Scroll map horizontally to see all tables.</p>
        </div>
    );
};

export default TableMap;