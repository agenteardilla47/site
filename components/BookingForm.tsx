import React, { useState } from 'react';

interface BookingFormProps {
    onSubmit: (customerName: string, customerContact: string) => void;
    onBack: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, onBack }) => {
    const [customerName, setCustomerName] = useState('');
    const [customerContact, setCustomerContact] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (customerName && customerContact) {
            onSubmit(customerName, customerContact);
        }
    };

    return (
        <div className="animate-slide-up bg-brand-surface/50 p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-6">Guest Information</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="customerName" className="block text-xs font-semibold text-brand-muted uppercase tracking-widest mb-2">Contact Name</label>
                    <input
                        type="text"
                        id="customerName"
                        value={customerName}
                        placeholder="e.g. John Smith"
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-brand-bg/50 border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-brand-primary/50 focus:outline-none transition"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="customerContact" className="block text-xs font-semibold text-brand-muted uppercase tracking-widest mb-2">Phone or Email</label>
                    <input
                        type="text"
                        id="customerContact"
                        placeholder="How can we reach you?"
                        value={customerContact}
                        onChange={(e) => setCustomerContact(e.target.value)}
                        className="w-full bg-brand-bg/50 border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-brand-primary/50 focus:outline-none transition"
                        required
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                     <button type="button" onClick={onBack} className="w-full sm:w-1/3 text-brand-muted font-bold py-4 transition-all">
                        Back
                    </button>
                    <button type="submit" className="w-full sm:w-2/3 bg-brand-primary text-brand-bg font-bold py-4 rounded-xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50" disabled={!customerName || !customerContact}>
                        Complete Booking
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookingForm;