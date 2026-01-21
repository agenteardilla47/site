import React from 'react';
import { useBookingContext } from '../context/BookingContext';
import { UserIcon, ClockIcon, TrashIcon } from './icons';

interface BookingListProps {
    selectedDate: Date;
}

const BookingList: React.FC<BookingListProps> = ({ selectedDate }) => {
    const { getBookingsByDate, removeBooking } = useBookingContext();
    const dateStr = selectedDate.toISOString().split('T')[0];
    const bookings = getBookingsByDate(dateStr);

    if (bookings.length === 0) {
        return <div className="text-center py-12 text-brand-muted">No reservations for {dateStr}.</div>;
    }

    return (
        <div className="space-y-4">
            {bookings.map(booking => (
                <div key={booking.id} className="bg-brand-bg/40 border border-white/5 p-4 rounded-2xl group flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary font-bold">
                            {booking.guestCount}
                        </div>
                        <div>
                            <p className="font-bold flex items-center gap-2">
                                <UserIcon className="w-3 h-3 text-brand-muted" /> {booking.customerName}
                            </p>
                            <p className="text-[10px] text-brand-muted uppercase tracking-widest">
                                {booking.zone.toUpperCase()} Wing • {booking.view === 'sea' ? 'Sea View' : 'City View'}
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="font-bold flex items-center gap-1">
                                <ClockIcon className="w-3 h-3 text-brand-primary" /> {booking.time}
                            </p>
                        </div>
                        <button 
                            onClick={() => window.confirm('Cancel this reservation?') && removeBooking(booking.id)}
                            className="p-2 text-brand-muted hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BookingList;