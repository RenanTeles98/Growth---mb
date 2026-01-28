import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options?: { value: string; label: string }[];
}

export function Select({ label, error, options, className = "", children, ...props }: SelectProps) {
    return (
        <div className="space-y-2">
            {label && (
                <label htmlFor={props.id} className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {label}
                </label>
            )}
            <select
                className={`flex h-10 w-full rounded-md border ${error
                        ? 'border-red-500 focus-visible:ring-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300'
                    } bg-white dark:bg-slate-950 px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
                {...props}
            >
                {options ? (
                    options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))
                ) : (
                    children
                )}
            </select>
            {error && (
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
        </div>
    );
}
