import React from 'react';
import { TIME_SLOTS } from '../constants';

interface TimeSelectorProps {
    selectedTime: string | null;
    onTimeSelect: (time: string) => void;
}

const TimeSelector: React.FC<TimeSelectorProps> = ({ selectedTime, onTimeSelect }) => {
    return (
        <div className="animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-center">2. Select a Time</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {TIME_SLOTS.map(time => {
                    const isSelected = selectedTime === time;
                    return (
                        <button
                            key={time}
                            onClick={() => onTimeSelect(time)}
                            className={`p-3 rounded-lg text-center font-medium transition-all duration-300 transform 
                                ${isSelected 
                                    ? 'bg-brand-primary text-white shadow-lg scale-105' 
                                    : 'bg-brand-bg hover:bg-brand-muted/50'
                                }`}
                        >
                            {time}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TimeSelector;
