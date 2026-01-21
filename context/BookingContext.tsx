import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';
import { Booking } from '../types.ts';
import { TIME_SLOTS } from '../constants.ts';

interface BookingContextType {
    bookings: Booking[];
    addBooking: (booking: Booking) => void;
    removeBooking: (bookingId: string) => void;
    isTableBooked: (date: string, time: string, tableId: string) => boolean;
    getBookingsByDate: (date: string) => Booking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        try {
            const storedBookings = localStorage.getItem('restaurantBookings');
            if (storedBookings) {
                setBookings(JSON.parse(storedBookings));
            }
        } catch (error) {
            console.error("Failed to load bookings from localStorage", error);
        }
    }, []);

    const saveBookings = (updatedBookings: Booking[]) => {
        try {
            localStorage.setItem('restaurantBookings', JSON.stringify(updatedBookings));
            setBookings(updatedBookings);
        } catch (error) {
            console.error("Failed to save bookings to localStorage", error);
        }
    };

    const addBooking = (booking: Booking) => {
        const updatedBookings = [...bookings, booking];
        saveBookings(updatedBookings);
    };

    const removeBooking = (bookingId: string) => {
        const updatedBookings = bookings.filter(b => b.id !== bookingId);
        saveBookings(updatedBookings);
    };
    
    const isTableBooked = useCallback((date: string, time: string, tableId: string): boolean => {
        return bookings.some(b => b.date === date && b.time === time && b.tableId === tableId);
    }, [bookings]);

    const getBookingsByDate = useCallback((date: string): Booking[] => {
        return bookings.filter(b => b.date === date).sort((a,b) => TIME_SLOTS.indexOf(a.time) - TIME_SLOTS.indexOf(b.time));
    }, [bookings]);

    return (
        <BookingContext.Provider value={{ bookings, addBooking, removeBooking, isTableBooked, getBookingsByDate }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBookingContext = () => {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBookingContext must be used within a BookingProvider');
    }
    return context;
};