import React, { useState } from 'react';

interface CalendarProps {
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateSelect }) => {
    const [displayDate, setDisplayDate] = useState(selectedDate);

    const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    const handlePrevMonth = () => {
        setDisplayDate(new Date(displayDate.getFullYear(), displayDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setDisplayDate(new Date(displayDate.getFullYear(), displayDate.getMonth() + 1, 1));
    };

    const renderDays = () => {
        const year = displayDate.getFullYear();
        const month = displayDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const today = new Date();
        today.setHours(0,0,0,0);

        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="w-full aspect-square"></div>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const currentDate = new Date(year, month, day);
            const isSelected = selectedDate.toDateString() === currentDate.toDateString();
            const isToday = today.toDateString() === currentDate.toDateString();
            const isPast = currentDate < today;

            let classes = 'w-full aspect-square flex items-center justify-center rounded-full transition duration-200 text-sm ';
            if (isPast) {
                classes += 'text-gray-600 cursor-not-allowed';
            } else if (isSelected) {
                classes += 'bg-brand-primary text-white font-bold scale-105';
            } else {
                classes += 'hover:bg-brand-muted/50 cursor-pointer';
                if (isToday) {
                    classes += ' border border-brand-primary text-brand-primary';
                } else {
                    classes += ' text-gray-300';
                }
            }

            days.push(
                <button key={day} className={classes} onClick={() => !isPast && onDateSelect(currentDate)} disabled={isPast}>
                    {day}
                </button>
            );
        }
        return days;
    };
    
    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4">
                <button onClick={handlePrevMonth} aria-label="Previous month" className="p-2 rounded-full hover:bg-brand-muted/50 transition duration-200">&lt;</button>
                <h3 className="text-lg font-semibold">{displayDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                <button onClick={handleNextMonth} aria-label="Next month" className="p-2 rounded-full hover:bg-brand-muted/50 transition duration-200">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
                {daysOfWeek.map(day => <div key={day} className="font-bold text-xs text-brand-muted">{day}</div>)}
                {renderDays()}
            </div>
        </div>
    );
};

export default Calendar;