import React, { useState, useMemo } from 'react';
import { Booking, Zone, ViewPreference } from './types.ts';
import { BookingProvider, useBookingContext } from './context/BookingContext.tsx';
import Calendar from './components/Calendar.tsx';
import TimeSelector from './components/TimeSelector.tsx';
import ReservationPrefs from './components/ReservationPrefs.tsx';
import BookingForm from './components/BookingForm.tsx';
import BookingList from './components/BookingList.tsx';
import { HeaderIcon, CalendarIcon, ClockIcon, TableIcon, UserIcon, CheckCircleIcon, ChevronRightIcon } from './components/icons.tsx';
import { POST_MIDNIGHT_TIMES } from './constants.ts';

type Step = 'date-time' | 'prefs' | 'details' | 'confirmed';

const AppContent: React.FC = () => {
    const [step, setStep] = useState<Step>('date-time');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    
    // Preferences
    const [guestCount, setGuestCount] = useState<number>(2);
    const [zone, setZone] = useState<Zone>('left');
    const [view, setView] = useState<ViewPreference>('sea');

    const [showBookings, setShowBookings] = useState(false);
    const { addBooking } = useBookingContext();

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
    };

    const handleBookingSubmit = (customerName: string, customerContact: string) => {
        if (selectedDate && selectedTime) {
            const isPostMidnight = POST_MIDNIGHT_TIMES.includes(selectedTime);
            const bookingDate = new Date(selectedDate);
            if (isPostMidnight) {
                bookingDate.setDate(bookingDate.getDate() + 1);
            }

            const newBooking: Booking = {
                id: `RESERV-${Date.now()}`,
                date: bookingDate.toISOString().split('T')[0],
                time: selectedTime,
                guestCount,
                zone,
                view,
                customerName,
                customerContact,
            };
            addBooking(newBooking);
            setStep('confirmed');
        }
    };
    
    const resetFlow = () => {
        setSelectedTime(null);
        setStep('date-time');
    };

    const formattedDate = useMemo(() => {
        return new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(selectedDate);
    }, [selectedDate]);

    const renderStep = () => {
        switch (step) {
            case 'date-time':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                        <div className="bg-brand-surface/50 p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <CalendarIcon className="w-5 h-5 text-brand-primary" /> Select Date
                            </h3>
                            <Calendar selectedDate={selectedDate} onDateSelect={handleDateSelect} />
                        </div>
                        <div className="bg-brand-surface/50 p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <ClockIcon className="w-5 h-5 text-brand-primary" /> Select Time
                            </h3>
                            <TimeSelector selectedTime={selectedTime} onTimeSelect={handleTimeSelect} />
                            {selectedTime && (
                                <button 
                                    onClick={() => setStep('prefs')}
                                    className="w-full mt-6 bg-brand-primary hover:bg-brand-primary/90 text-brand-bg font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 group"
                                >
                                    Set Preferences <ChevronRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            )}
                        </div>
                    </div>
                );
            case 'prefs':
                return (
                    <ReservationPrefs 
                        guestCount={guestCount}
                        setGuestCount={setGuestCount}
                        zone={zone}
                        setZone={setZone}
                        view={view}
                        setView={setView}
                        onNext={() => setStep('details')}
                        onBack={() => setStep('date-time')}
                    />
                );
            case 'details':
                return (
                    <div className="animate-fade-in">
                        <div className="mb-6 p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-xl flex items-center justify-between">
                            <div className="text-sm">
                                <span className="block text-brand-muted uppercase text-[10px] font-bold">Your Reservation</span>
                                <span className="font-bold">{guestCount} Guests • {zone.toUpperCase()} Wing • {view === 'sea' ? 'Sea' : 'City'} View</span>
                            </div>
                            <button onClick={() => setStep('prefs')} className="text-brand-primary text-xs hover:underline">Edit</button>
                        </div>
                        <BookingForm onSubmit={handleBookingSubmit} onBack={() => setStep('prefs')} />
                    </div>
                );
            case 'confirmed':
                return (
                    <div className="text-center py-12 px-6 bg-brand-surface rounded-3xl border border-brand-primary/20 animate-slide-up max-w-md mx-auto">
                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircleIcon className="w-12 h-12 text-green-500" />
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Reservation Confirmed</h2>
                        <p className="text-brand-muted mb-8">Elevate your evening at our rooftop lounge.</p>
                        
                        <div className="bg-brand-bg/50 p-6 rounded-2xl text-left border border-white/5 mb-8">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div><span className="text-brand-muted block">Arrival</span> {formattedDate} @ {selectedTime}</div>
                                <div><span className="text-brand-muted block">Guests</span> {guestCount} People</div>
                                <div><span className="text-brand-muted block">Zone</span> {zone.toUpperCase()} Wing</div>
                                <div><span className="text-brand-muted block">View</span> {view === 'sea' ? 'Sea View' : 'City View'}</div>
                            </div>
                        </div>

                        <button onClick={resetFlow} className="w-full bg-brand-primary text-brand-bg font-bold py-4 rounded-xl hover:bg-brand-primary/90 transition-all">
                            New Reservation
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-brand-bg text-brand-text pb-24 selection:bg-brand-primary selection:text-brand-bg">
            <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <HeaderIcon className="w-8 h-8 text-brand-primary" />
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold tracking-tight text-brand-primary">ELEVATION</h1>
                            <p className="text-[10px] tracking-[0.2em] text-brand-muted uppercase leading-none">Rooftop Lounge</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowBookings(!showBookings)}
                        className="text-xs font-semibold px-4 py-2 rounded-full border border-brand-primary/30 text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-all"
                    >
                        {showBookings ? 'Back to Booking' : 'Staff Dashboard'}
                    </button>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 pt-10 pb-20">
                {showBookings ? (
                    <div className="animate-fade-in">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <TableIcon className="w-6 h-6 text-brand-primary" /> Active Reservations
                        </h2>
                        <div className="bg-brand-surface rounded-2xl p-6 border border-white/5">
                            <BookingList selectedDate={selectedDate} />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {step !== 'confirmed' && (
                            <div className="flex items-center justify-center gap-4 text-center">
                                <StepDot active={step === 'date-time'} done={step !== 'date-time'} />
                                <StepDot active={step === 'prefs'} done={step === 'details'} />
                                <StepDot active={step === 'details'} done={false} />
                            </div>
                        )}
                        {renderStep()}
                    </div>
                )}
            </main>
        </div>
    );
};

const StepDot: React.FC<{ active: boolean; done: boolean }> = ({ active, done }) => (
    <div className={`w-3 h-3 rounded-full transition-all duration-300 ${active ? 'bg-brand-primary ring-4 ring-brand-primary/20 scale-125' : done ? 'bg-brand-primary/40' : 'bg-white/10'}`} />
);

const App: React.FC = () => (
    <BookingProvider>
        <AppContent />
    </BookingProvider>
);

export default App;