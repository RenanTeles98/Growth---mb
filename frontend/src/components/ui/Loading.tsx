import React from "react";

interface LoadingProps {
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function Loading({ size = "md", className = "" }: LoadingProps) {
    const sizes = {
        sm: "h-4 w-4 border-2",
        md: "h-8 w-8 border-2",
        lg: "h-12 w-12 border-3",
    };

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <div
                className={`${sizes[size]} animate-spin rounded-full border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-slate-100`}
            />
        </div>
    );
}
