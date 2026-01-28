import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export function Textarea({ label, error, helperText, className = "", ...props }: TextareaProps) {
    return (
        <div className="space-y-2">
            {label && (
                <label htmlFor={props.id} className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {label}
                </label>
            )}
            <textarea
                className={`flex min-h-[80px] w-full rounded-md border ${error
                        ? 'border-red-500 focus-visible:ring-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300'
                    } bg-white dark:bg-slate-950 px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
                {...props}
            />
            {error && (
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
            {helperText && !error && (
                <p className="text-sm text-slate-500">{helperText}</p>
            )}
        </div>
    );
}
