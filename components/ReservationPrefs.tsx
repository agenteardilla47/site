import React from 'react';
import { Zone, ViewPreference } from '../types.ts';
import { MAX_GUESTS_PER_BOOKING } from '../constants.ts';
import { UserIcon } from './icons.tsx';

interface ReservationPrefsProps {
    guestCount: number;
    setGuestCount: (count: number) => void;
    zone: Zone;
    setZone: (zone: Zone) => void;
    view: ViewPreference;
    setView: (view: ViewPreference) => void;
    onNext: () => void;
    onBack: () => void;
}

const ReservationPrefs: React.FC<ReservationPrefsProps> = ({ 
    guestCount, setGuestCount, zone, setZone, view, setView, onNext, onBack 
}) => {
    return (
        <div className="animate-fade-in space-y-8">
            {/* Guest Count */}
            <div className="bg-brand-surface/50 p-6 rounded-2xl border border-white/5">
                <label className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <UserIcon className="w-5 h-5 text-brand-primary" /> Number of Guests
                </label>
                <div className="flex items-center gap-4">
                    <button 
                        type="button"
                        onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                        className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-brand-primary hover:text-brand-bg transition-all"
                    >-</button>
                    <input 
                        type="number" 
                        value={guestCount}
                        onChange={(e) => setGuestCount(Math.min(MAX_GUESTS_PER_BOOKING, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="flex-1 bg-brand-bg/50 border border-white/10 rounded-xl py-3 text-center text-2xl font-bold text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
                        min="1"
                        max={MAX_GUESTS_PER_BOOKING}
                    />
                    <button 
                        type="button"
                        onClick={() => setGuestCount(Math.min(MAX_GUESTS_PER_BOOKING, guestCount + 1))}
                        className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-brand-primary hover:text-brand-bg transition-all"
                    >+</button>
                </div>
                <p className="text-xs text-brand-muted mt-2 text-center">Maximum capacity per booking: {MAX_GUESTS_PER_BOOKING} guests</p>
            </div>

            {/* Zone & View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-surface/50 p-6 rounded-2xl border border-white/5">
                    <label className="text-sm font-semibold text-brand-muted uppercase tracking-widest mb-4 block">Select Zone</label>
                    <div className="flex gap-2">
                        <button 
                            type="button"
                            onClick={() => setZone('left')}
                            className={`flex-1 py-4 rounded-xl font-bold border transition-all ${zone === 'left' ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-lg shadow-brand-primary/20' : 'bg-brand-bg/50 border-white/5 text-brand-muted hover:border-brand-primary/50'}`}
                        >
                            Left Wing
                        </button>
                        <button 
                            type="button"
                            onClick={() => setZone('right')}
                            className={`flex-1 py-4 rounded-xl font-bold border transition-all ${zone === 'right' ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-lg shadow-brand-primary/20' : 'bg-brand-bg/50 border-white/5 text-brand-muted hover:border-brand-primary/50'}`}
                        >
                            Right Wing
                        </button>
                    </div>
                </div>

                <div className="bg-brand-surface/50 p-6 rounded-2xl border border-white/5">
                    <label className="text-sm font-semibold text-brand-muted uppercase tracking-widest mb-4 block">View Preference</label>
                    <div className="flex gap-2">
                        <button 
                            type="button"
                            onClick={() => setView('sea')}
                            className={`flex-1 py-4 rounded-xl font-bold border transition-all ${view === 'sea' ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-lg shadow-brand-primary/20' : 'bg-brand-bg/50 border-white/5 text-brand-muted hover:border-brand-primary/50'}`}
                        >
                            Sea View
                        </button>
                        <button 
                            type="button"
                            onClick={() => setView('standard')}
                            className={`flex-1 py-4 rounded-xl font-bold border transition-all ${view === 'standard' ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-lg shadow-brand-primary/20' : 'bg-brand-bg/50 border-white/5 text-brand-muted hover:border-brand-primary/50'}`}
                        >
                            City View
                        </button>
                    </div>
                </div>
            </div>

            {/* Visual Zone Indicator */}
            <div className="relative h-24 bg-brand-bg/80 border border-white/5 rounded-3xl overflow-hidden flex items-center justify-center p-4">
                <div className="absolute top-0 left-0 right-0 h-2 bg-blue-500/20 blur-sm"></div>
                <div className="text-[10px] text-brand-muted absolute top-3 tracking-[0.4em] uppercase">The Sea</div>
                <div className="flex w-full gap-4 h-full pt-4">
                    <div className={`flex-1 rounded-xl flex items-center justify-center transition-all ${zone === 'left' ? 'bg-brand-primary/10 border border-brand-primary' : 'bg-white/5 border border-transparent opacity-50'}`}>
                        <span className="text-[10px] font-bold">LEFT</span>
                    </div>
                    <div className={`flex-1 rounded-xl flex items-center justify-center transition-all ${zone === 'right' ? 'bg-brand-primary/10 border border-brand-primary' : 'bg-white/5 border border-transparent opacity-50'}`}>
                        <span className="text-[10px] font-bold">RIGHT</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <button type="button" onClick={onBack} className="flex-1 py-4 text-brand-muted font-bold hover:text-brand-text transition-all">Back</button>
                <button type="button" onClick={onNext} className="flex-[2] bg-brand-primary text-brand-bg py-4 rounded-xl font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Continue with {guestCount} Guests
                </button>
            </div>
        </div>
    );
};

export default ReservationPrefs;