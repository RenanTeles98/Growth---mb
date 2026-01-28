"use client";

import { useState } from "react";

interface CalendarProps {
    currentDate: Date;
    contents: any[];
    onDateClick: (date: Date) => void;
}

export function Calendar({ currentDate, contents, onDateClick }: CalendarProps) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
        days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    const getContentsForDay = (day: number) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return contents.filter(c => c.scheduledDate?.startsWith(dateStr));
    };

    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    return (
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-7 gap-px bg-slate-200 dark:bg-slate-800">
                {weekDays.map(day => (
                    <div key={day} className="bg-slate-50 dark:bg-slate-900 p-2 text-center text-sm font-medium text-slate-600 dark:text-slate-400">
                        {day}
                    </div>
                ))}
                {days.map((day, idx) => {
                    const dayContents = day ? getContentsForDay(day) : [];
                    const isToday = day === new Date().getDate() &&
                        month === new Date().getMonth() &&
                        year === new Date().getFullYear();

                    return (
                        <div
                            key={idx}
                            onClick={() => day && onDateClick(new Date(year, month, day))}
                            className={`bg-white dark:bg-slate-900 min-h-[100px] p-2 ${day ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800' : ''
                                }`}
                        >
                            {day && (
                                <>
                                    <div className={`text-sm font-medium mb-1 ${isToday ? 'bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : 'text-slate-900 dark:text-slate-100'
                                        }`}>
                                        {day}
                                    </div>
                                    <div className="space-y-1">
                                        {dayContents.slice(0, 2).map((content, i) => (
                                            <div
                                                key={i}
                                                className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded truncate"
                                            >
                                                {content.title}
                                            </div>
                                        ))}
                                        {dayContents.length > 2 && (
                                            <div className="text-xs text-slate-500">+{dayContents.length - 2} mais</div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
